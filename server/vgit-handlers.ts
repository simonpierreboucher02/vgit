import { filesystemService } from "./services/filesystemService.js";
import { terminalService, type TerminalResult } from "./services/terminalService.js";
import { projectService } from "./services/projectService.js";
import { tavilyService } from "./services/tavilyService.js";
import { logger } from "./utils/logger.js";

export interface ToolResult {
  success: boolean;
  data?: any;
  error?: string;
}

export async function handleToolCall(
  toolName: string,
  input: any,
  projectDir: string,
  projectId: number,
): Promise<ToolResult> {
  try {
    switch (toolName) {
      case "create_directory": {
        const result = await filesystemService.createDirectory(projectDir, input.path);
        return { success: true, data: { path: result } };
      }

      case "write_file": {
        const result = await filesystemService.writeFile(projectDir, input.path, input.content);
        return { success: true, data: result };
      }

      case "read_file": {
        const content = await filesystemService.readFile(projectDir, input.path);
        return { success: true, data: { path: input.path, content } };
      }

      case "delete_file": {
        await filesystemService.deleteFile(projectDir, input.path);
        return { success: true, data: { path: input.path } };
      }

      case "list_directory": {
        const entries = await filesystemService.listDirectory(projectDir, input.path);
        return { success: true, data: { path: input.path, entries } };
      }

      case "create_project_structure": {
        const result = await filesystemService.createProjectStructure(
          projectDir,
          input.files,
          input.directories,
        );
        return { success: true, data: result };
      }

      case "run_terminal_command": {
        const result: TerminalResult = await terminalService.runCommand(
          projectDir,
          input.command,
          input.timeout || 60,
        );
        return { success: result.exitCode === 0, data: result };
      }

      case "search_web": {
        const results = await tavilyService.search(input.query, input.maxResults || 5);
        return { success: true, data: { results } };
      }

      case "scrape_url": {
        const content = await tavilyService.scrapeUrl(input.url);
        return { success: true, data: { url: input.url, content } };
      }

      case "move_file": {
        await filesystemService.moveFile(projectDir, input.source, input.destination);
        return { success: true, data: { source: input.source, destination: input.destination } };
      }

      case "zip_project": {
        const zipPath = await projectService.zipProject(projectId, input.excludePatterns);
        return { success: true, data: { zipPath } };
      }

      case "search_code": {
        const results = await filesystemService.searchCode(
          projectDir,
          input.pattern,
          input.fileExtensions,
        );
        return { success: true, data: { results, count: results.length } };
      }

      default:
        return { success: false, error: `Unknown tool: ${toolName}` };
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    logger.error("handler", `Tool ${toolName} failed: ${message}`);
    return { success: false, error: message };
  }
}
