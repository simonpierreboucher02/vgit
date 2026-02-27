import fs from "fs/promises";
import path from "path";
import archiver from "archiver";
import { createWriteStream } from "fs";
import { storage } from "../storage.js";
import { filesystemService } from "./filesystemService.js";
import { logger } from "../utils/logger.js";

const PROJECTS_ROOT = path.resolve("projects");

export const projectService = {
  async createProject(
    userId: number | undefined,
    name: string,
    description?: string,
    language?: string,
    framework?: string,
  ) {
    const project = await storage.createProject({
      userId: userId ?? null,
      name,
      description: description ?? null,
      language: language ?? null,
      framework: framework ?? null,
      rootPath: "", // Updated after creation
    });

    const projectDir = path.join(PROJECTS_ROOT, String(project.id));
    await fs.mkdir(projectDir, { recursive: true });

    await storage.updateProject(project.id, { rootPath: projectDir });

    logger.info("project", `Created project ${project.id}: ${name}`);
    return { ...project, rootPath: projectDir };
  },

  async zipProject(
    projectId: number,
    excludePatterns: string[] = ["node_modules", ".git", "__pycache__"],
  ): Promise<string> {
    const projectDir = filesystemService.getProjectDir(projectId);
    const project = await storage.getProject(projectId);
    const zipName = `${project?.name || "project"}-${projectId}.zip`;
    const zipPath = path.join(PROJECTS_ROOT, zipName);

    return new Promise((resolve, reject) => {
      const output = createWriteStream(zipPath);
      const archive = archiver("zip", { zlib: { level: 9 } });

      output.on("close", () => {
        logger.info("project", `Zipped project ${projectId}: ${archive.pointer()} bytes`);
        resolve(zipPath);
      });

      archive.on("error", reject);
      archive.pipe(output);

      archive.glob("**/*", {
        cwd: projectDir,
        ignore: excludePatterns,
        dot: true,
      });

      archive.finalize();
    });
  },

  async getProjectStats(projectId: number) {
    const projectDir = filesystemService.getProjectDir(projectId);
    const files = await filesystemService.getProjectTree(projectDir);

    let totalSize = 0;
    let fileCount = 0;
    let dirCount = 0;

    for (const f of files) {
      if (f.endsWith("/")) {
        dirCount++;
      } else {
        fileCount++;
        try {
          const stats = await fs.stat(path.join(projectDir, f));
          totalSize += stats.size;
        } catch {
          // skip
        }
      }
    }

    return { fileCount, dirCount, totalSize, files };
  },
};
