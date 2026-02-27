import fs from "fs/promises";
import path from "path";
import { logger } from "../utils/logger.js";

const PROJECTS_ROOT = path.resolve("projects");

function safePath(projectDir: string, relativePath: string): string {
  const resolved = path.resolve(projectDir, relativePath);
  if (!resolved.startsWith(projectDir)) {
    throw new Error("Path traversal detected: path escapes project directory");
  }
  return resolved;
}

export const filesystemService = {
  getProjectDir(projectId: number | string): string {
    return path.join(PROJECTS_ROOT, String(projectId));
  },

  async createDirectory(projectDir: string, relativePath: string): Promise<string> {
    const fullPath = safePath(projectDir, relativePath);
    await fs.mkdir(fullPath, { recursive: true });
    logger.info("fs", `Created directory: ${relativePath}`);
    return relativePath;
  },

  async writeFile(projectDir: string, relativePath: string, content: string): Promise<{ path: string; size: number }> {
    const fullPath = safePath(projectDir, relativePath);
    await fs.mkdir(path.dirname(fullPath), { recursive: true });
    await fs.writeFile(fullPath, content, "utf-8");
    const stats = await fs.stat(fullPath);
    logger.info("fs", `Wrote file: ${relativePath} (${stats.size} bytes)`);
    return { path: relativePath, size: stats.size };
  },

  async readFile(projectDir: string, relativePath: string): Promise<string> {
    const fullPath = safePath(projectDir, relativePath);
    return fs.readFile(fullPath, "utf-8");
  },

  async deleteFile(projectDir: string, relativePath: string): Promise<void> {
    const fullPath = safePath(projectDir, relativePath);
    await fs.unlink(fullPath);
    logger.info("fs", `Deleted file: ${relativePath}`);
  },

  async listDirectory(projectDir: string, relativePath: string): Promise<{ name: string; type: "file" | "directory" }[]> {
    const fullPath = safePath(projectDir, relativePath || ".");
    const entries = await fs.readdir(fullPath, { withFileTypes: true });
    return entries.map((e) => ({
      name: e.name,
      type: e.isDirectory() ? "directory" : "file",
    }));
  },

  async moveFile(projectDir: string, source: string, destination: string): Promise<void> {
    const srcPath = safePath(projectDir, source);
    const destPath = safePath(projectDir, destination);
    await fs.mkdir(path.dirname(destPath), { recursive: true });
    await fs.rename(srcPath, destPath);
    logger.info("fs", `Moved: ${source} -> ${destination}`);
  },

  async createProjectStructure(
    projectDir: string,
    files: { path: string; content: string }[],
    directories?: string[],
  ): Promise<{ filesCreated: number; directoriesCreated: number }> {
    await fs.mkdir(projectDir, { recursive: true });

    let dirCount = 0;
    if (directories) {
      for (const dir of directories) {
        await this.createDirectory(projectDir, dir);
        dirCount++;
      }
    }

    let fileCount = 0;
    for (const file of files) {
      await this.writeFile(projectDir, file.path, file.content);
      fileCount++;
    }

    return { filesCreated: fileCount, directoriesCreated: dirCount };
  },

  async searchCode(
    projectDir: string,
    pattern: string,
    fileExtensions?: string[],
  ): Promise<{ file: string; line: number; content: string }[]> {
    const results: { file: string; line: number; content: string }[] = [];
    const regex = new RegExp(pattern, "gi");

    async function walkDir(dir: string) {
      const entries = await fs.readdir(dir, { withFileTypes: true });
      for (const entry of entries) {
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          if (entry.name === "node_modules" || entry.name === ".git") continue;
          await walkDir(fullPath);
        } else {
          if (fileExtensions && !fileExtensions.some((ext) => entry.name.endsWith(ext))) continue;
          try {
            const content = await fs.readFile(fullPath, "utf-8");
            const lines = content.split("\n");
            lines.forEach((line, idx) => {
              if (regex.test(line)) {
                results.push({
                  file: path.relative(projectDir, fullPath),
                  line: idx + 1,
                  content: line.trim(),
                });
              }
              regex.lastIndex = 0;
            });
          } catch {
            // Skip binary files
          }
        }
      }
    }

    await walkDir(projectDir);
    return results.slice(0, 50);
  },

  async getProjectTree(projectDir: string): Promise<string[]> {
    const files: string[] = [];

    async function walk(dir: string) {
      try {
        const entries = await fs.readdir(dir, { withFileTypes: true });
        for (const entry of entries) {
          if (entry.name === "node_modules" || entry.name === ".git") continue;
          const rel = path.relative(projectDir, path.join(dir, entry.name));
          if (entry.isDirectory()) {
            files.push(rel + "/");
            await walk(path.join(dir, entry.name));
          } else {
            files.push(rel);
          }
        }
      } catch {
        // Directory might not exist yet
      }
    }

    await walk(projectDir);
    return files.sort();
  },
};
