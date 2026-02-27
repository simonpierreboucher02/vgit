import { useState, useCallback, useRef } from "react";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export interface AgentStep {
  toolId: string;
  name: string;
  status: "running" | "complete" | "error";
  data?: any;
}

export interface TerminalLine {
  command: string;
  stdout: string;
  stderr: string;
  exitCode: number;
}

export interface FileEvent {
  path: string;
  language?: string;
}

interface UseChatOptions {
  onFileCreated?: (event: FileEvent) => void;
  onDirectoryCreated?: (event: { path: string }) => void;
  onTerminalOutput?: (output: TerminalLine) => void;
  onProjectStructure?: (files: string[]) => void;
  onSessionInfo?: (info: { sessionId: number; projectId: number }) => void;
}

export function useChat(options: UseChatOptions = {}) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [agentSteps, setAgentSteps] = useState<AgentStep[]>([]);
  const [streamingText, setStreamingText] = useState("");
  const [sessionId, setSessionId] = useState<number | null>(null);
  const [projectId, setProjectId] = useState<number | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const sendMessage = useCallback(
    async (message: string, projectName?: string) => {
      if (!message.trim() || isStreaming) return;

      const userMsg: ChatMessage = {
        id: crypto.randomUUID(),
        role: "user",
        content: message,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, userMsg]);
      setIsStreaming(true);
      setStreamingText("");
      setAgentSteps([]);

      const controller = new AbortController();
      abortRef.current = controller;

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            message,
            projectId,
            sessionId,
            projectName,
          }),
          signal: controller.signal,
        });

        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const reader = response.body!.getReader();
        const decoder = new TextDecoder();
        let buffer = "";
        let fullText = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() || "";

          let eventType = "";
          for (const line of lines) {
            if (line.startsWith("event: ")) {
              eventType = line.slice(7);
            } else if (line.startsWith("data: ") && eventType) {
              try {
                const data = JSON.parse(line.slice(6));
                handleSSEEvent(eventType, data, fullText, (t) => {
                  fullText = t;
                });
              } catch {
                // Skip malformed data
              }
              eventType = "";
            }
          }
        }

        // Add complete assistant message
        if (fullText) {
          const assistantMsg: ChatMessage = {
            id: crypto.randomUUID(),
            role: "assistant",
            content: fullText,
            timestamp: new Date(),
          };
          setMessages((prev) => [...prev, assistantMsg]);
        }
      } catch (error: any) {
        if (error.name !== "AbortError") {
          const errorMsg: ChatMessage = {
            id: crypto.randomUUID(),
            role: "assistant",
            content: `Error: ${error.message}`,
            timestamp: new Date(),
          };
          setMessages((prev) => [...prev, errorMsg]);
        }
      } finally {
        setIsStreaming(false);
        setStreamingText("");
        abortRef.current = null;
      }
    },
    [isStreaming, sessionId, projectId],
  );

  function handleSSEEvent(
    event: string,
    data: any,
    currentText: string,
    setText: (t: string) => void,
  ) {
    switch (event) {
      case "session_info":
        setSessionId(data.sessionId);
        setProjectId(data.projectId);
        options.onSessionInfo?.(data);
        break;

      case "text":
        const newText = currentText + data.content;
        setText(newText);
        setStreamingText(newText);
        break;

      case "tool_start":
        setAgentSteps((prev) => [
          ...prev,
          { toolId: data.toolId, name: data.name, status: "running" },
        ]);
        break;

      case "tool_complete":
        setAgentSteps((prev) =>
          prev.map((s) =>
            s.toolId === data.toolId
              ? { ...s, status: data.success ? "complete" : "error", data: data.data }
              : s,
          ),
        );
        break;

      case "file_created":
      case "file_updated":
        options.onFileCreated?.(data);
        break;

      case "directory_created":
        options.onDirectoryCreated?.(data);
        break;

      case "terminal_output":
        options.onTerminalOutput?.(data);
        break;

      case "project_structure":
        options.onProjectStructure?.(data.files);
        break;

      case "error":
        const errText = currentText + `\n\nError: ${data.message}`;
        setText(errText);
        setStreamingText(errText);
        break;
    }
  }

  const stopStreaming = useCallback(() => {
    abortRef.current?.abort();
  }, []);

  const resetChat = useCallback(() => {
    setMessages([]);
    setAgentSteps([]);
    setStreamingText("");
    setSessionId(null);
    setProjectId(null);
  }, []);

  return {
    messages,
    isStreaming,
    streamingText,
    agentSteps,
    sessionId,
    projectId,
    sendMessage,
    stopStreaming,
    resetChat,
  };
}
