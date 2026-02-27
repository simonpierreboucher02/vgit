import Anthropic from "@anthropic-ai/sdk";
import type { Response } from "express";
import { vgitTools, SYSTEM_PROMPT } from "./claude/toolDefinitions.js";
import { updateSessionTokens } from "./claude/tokenManagement.js";
import { handleToolCall } from "../vgit-handlers.js";
import { filesystemService } from "./filesystemService.js";
import { storage } from "../storage.js";
import { logger } from "../utils/logger.js";

const client = new Anthropic();

function sendSSE(res: Response, event: string, data: any) {
  res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
}

export async function streamChat(
  res: Response,
  userMessage: string,
  sessionId: number,
  projectId: number,
  projectDir: string,
) {
  // Save user message
  await storage.createMessage({
    sessionId,
    role: "user",
    content: userMessage,
  });

  // Get conversation history
  const history = await storage.getMessagesBySession(sessionId);
  const messages: Anthropic.MessageParam[] = history.map((m) => ({
    role: m.role as "user" | "assistant",
    content: m.content,
  }));

  let totalInputTokens = 0;
  let totalOutputTokens = 0;
  let continueLoop = true;

  while (continueLoop) {
    continueLoop = false;

    try {
      const stream = await client.messages.create({
        model: "claude-sonnet-4-6",
        max_tokens: 16384,
        system: SYSTEM_PROMPT,
        tools: vgitTools,
        messages,
        stream: true,
      });

      let currentText = "";
      let toolUseBlocks: any[] = [];
      let currentToolUse: any = null;
      let inputJson = "";

      for await (const event of stream) {
        switch (event.type) {
          case "message_start":
            if (event.message.usage) {
              totalInputTokens += event.message.usage.input_tokens;
            }
            break;

          case "content_block_start":
            if (event.content_block.type === "text") {
              currentText = "";
            } else if (event.content_block.type === "tool_use") {
              currentToolUse = {
                id: event.content_block.id,
                name: event.content_block.name,
              };
              inputJson = "";
              sendSSE(res, "tool_start", {
                toolId: event.content_block.id,
                name: event.content_block.name,
              });
            }
            break;

          case "content_block_delta":
            if (event.delta.type === "text_delta") {
              currentText += event.delta.text;
              sendSSE(res, "text", { content: event.delta.text });
            } else if (event.delta.type === "input_json_delta") {
              inputJson += event.delta.partial_json;
            }
            break;

          case "content_block_stop":
            if (currentToolUse) {
              try {
                currentToolUse.input = JSON.parse(inputJson || "{}");
              } catch {
                currentToolUse.input = {};
              }
              toolUseBlocks.push(currentToolUse);
              currentToolUse = null;
              inputJson = "";
            }
            break;

          case "message_delta":
            if (event.usage) {
              totalOutputTokens += event.usage.output_tokens;
            }
            break;
        }
      }

      // Process tool calls if any
      if (toolUseBlocks.length > 0) {
        // Add assistant message with text + tool_use
        const assistantContent: any[] = [];
        if (currentText) {
          assistantContent.push({ type: "text", text: currentText });
        }
        for (const tool of toolUseBlocks) {
          assistantContent.push({
            type: "tool_use",
            id: tool.id,
            name: tool.name,
            input: tool.input,
          });
        }
        messages.push({ role: "assistant", content: assistantContent });

        // Execute tools and build tool_result messages
        const toolResults: any[] = [];
        for (const tool of toolUseBlocks) {
          const result = await handleToolCall(tool.name, tool.input, projectDir, projectId);

          sendSSE(res, "tool_complete", {
            toolId: tool.id,
            name: tool.name,
            success: result.success,
            data: result.data,
          });

          // Send specific events for UI updates
          if (tool.name === "write_file" && result.success) {
            sendSSE(res, "file_created", {
              path: tool.input.path,
              language: tool.input.path.split(".").pop(),
            });
          } else if (tool.name === "create_directory" && result.success) {
            sendSSE(res, "directory_created", { path: tool.input.path });
          } else if (tool.name === "run_terminal_command") {
            sendSSE(res, "terminal_output", result.data);
          } else if (tool.name === "create_project_structure" && result.success) {
            const tree = await filesystemService.getProjectTree(projectDir);
            sendSSE(res, "project_structure", { files: tree });
          }

          toolResults.push({
            type: "tool_result",
            tool_use_id: tool.id,
            content: JSON.stringify(result.success ? result.data : { error: result.error }),
          });
        }

        messages.push({ role: "user", content: toolResults });

        // Send updated project tree
        const tree = await filesystemService.getProjectTree(projectDir);
        sendSSE(res, "project_structure", { files: tree });

        // Continue the loop to let Claude process tool results
        continueLoop = true;
      } else {
        // No tool calls, save assistant response
        if (currentText) {
          await storage.createMessage({
            sessionId,
            role: "assistant",
            content: currentText,
          });
        }
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      logger.error("claude", `Stream error: ${message}`);
      sendSSE(res, "error", { message });
      break;
    }
  }

  // Update token counts
  await updateSessionTokens(sessionId, totalInputTokens, totalOutputTokens);

  sendSSE(res, "done", {
    inputTokens: totalInputTokens,
    outputTokens: totalOutputTokens,
  });
}
