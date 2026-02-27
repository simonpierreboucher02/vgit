import type Anthropic from "@anthropic-ai/sdk";

export const vgitTools: Anthropic.Tool[] = [
  {
    name: "create_directory",
    description: "Create a directory (and parent directories if needed) within the project.",
    input_schema: {
      type: "object" as const,
      properties: {
        path: { type: "string", description: "Relative path of the directory to create" },
      },
      required: ["path"],
    },
  },
  {
    name: "write_file",
    description: "Write content to a file within the project. Creates parent directories if needed.",
    input_schema: {
      type: "object" as const,
      properties: {
        path: { type: "string", description: "Relative file path" },
        content: { type: "string", description: "File content to write" },
      },
      required: ["path", "content"],
    },
  },
  {
    name: "read_file",
    description: "Read the content of a file within the project.",
    input_schema: {
      type: "object" as const,
      properties: {
        path: { type: "string", description: "Relative file path to read" },
      },
      required: ["path"],
    },
  },
  {
    name: "delete_file",
    description: "Delete a file within the project.",
    input_schema: {
      type: "object" as const,
      properties: {
        path: { type: "string", description: "Relative file path to delete" },
      },
      required: ["path"],
    },
  },
  {
    name: "list_directory",
    description: "List all files and directories within a path in the project.",
    input_schema: {
      type: "object" as const,
      properties: {
        path: { type: "string", description: "Relative directory path (empty string for root)" },
      },
      required: ["path"],
    },
  },
  {
    name: "create_project_structure",
    description:
      "Create a complete project structure in batch. Provide an array of files with their paths and contents.",
    input_schema: {
      type: "object" as const,
      properties: {
        files: {
          type: "array",
          items: {
            type: "object",
            properties: {
              path: { type: "string", description: "Relative file path" },
              content: { type: "string", description: "File content" },
            },
            required: ["path", "content"],
          },
          description: "Array of files to create",
        },
        directories: {
          type: "array",
          items: { type: "string" },
          description: "Additional empty directories to create",
        },
      },
      required: ["files"],
    },
  },
  {
    name: "run_terminal_command",
    description:
      "Execute a shell command within the project directory. Useful for npm install, pip install, build commands, etc.",
    input_schema: {
      type: "object" as const,
      properties: {
        command: { type: "string", description: "Shell command to execute" },
        timeout: {
          type: "number",
          description: "Timeout in seconds (default 60, max 120)",
        },
      },
      required: ["command"],
    },
  },
  {
    name: "search_web",
    description: "Search the web for documentation, tutorials, or technical information.",
    input_schema: {
      type: "object" as const,
      properties: {
        query: { type: "string", description: "Search query" },
        maxResults: { type: "number", description: "Max results (default 5)" },
      },
      required: ["query"],
    },
  },
  {
    name: "scrape_url",
    description: "Fetch and extract text content from a URL for documentation reference.",
    input_schema: {
      type: "object" as const,
      properties: {
        url: { type: "string", description: "URL to scrape" },
      },
      required: ["url"],
    },
  },
  {
    name: "move_file",
    description: "Move or rename a file within the project.",
    input_schema: {
      type: "object" as const,
      properties: {
        source: { type: "string", description: "Source relative path" },
        destination: { type: "string", description: "Destination relative path" },
      },
      required: ["source", "destination"],
    },
  },
  {
    name: "zip_project",
    description: "Create a zip archive of the entire project for download.",
    input_schema: {
      type: "object" as const,
      properties: {
        excludePatterns: {
          type: "array",
          items: { type: "string" },
          description: "Glob patterns to exclude (e.g. node_modules)",
        },
      },
    },
  },
  {
    name: "search_code",
    description: "Search for text patterns across project files.",
    input_schema: {
      type: "object" as const,
      properties: {
        pattern: { type: "string", description: "Text or regex pattern to search" },
        fileExtensions: {
          type: "array",
          items: { type: "string" },
          description: "File extensions to search (e.g. ['.ts', '.js'])",
        },
      },
      required: ["pattern"],
    },
  },
];

export const SYSTEM_PROMPT = `You are vgit, an expert AI code generation agent powered by Claude Opus 4.6.
You help users create complete software projects from natural language descriptions.

Your capabilities:
- Create complete project structures with all necessary files
- Write production-quality code in TypeScript, JavaScript, Python, R, Go, Rust, Java, Ruby, HTML/CSS, and more
- Install dependencies using npm, pip, cargo, etc.
- Run build and compile commands
- Search the web for documentation when needed
- Create proper configuration files (package.json, tsconfig.json, etc.)

Guidelines:
1. Always start by creating the project structure (directories and config files first)
2. Write clean, well-organized, production-ready code
3. Include proper error handling and type safety
4. Install all required dependencies
5. Add necessary configuration files
6. Test the project compiles/builds successfully
7. Explain what you're doing at each step

When creating a project:
1. Analyze the user's request to understand the full scope
2. Plan the file structure
3. Create directories and files in logical order
4. Install dependencies
5. Verify the project builds

Be thorough but efficient. Create complete, working projects.`;
