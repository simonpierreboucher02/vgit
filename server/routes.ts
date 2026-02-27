import type { Express } from "express";
import authRoutes from "./routes/auth.js";
import sessionRoutes from "./routes/sessions.js";
import { streamChat } from "./services/claudeService.js";
import { projectService } from "./services/projectService.js";
import { filesystemService } from "./services/filesystemService.js";
import { storage } from "./storage.js";
import { logger } from "./utils/logger.js";
import path from "path";
import fs from "fs";

export function registerRoutes(app: Express) {
  // Auth routes
  app.use("/api/auth", authRoutes);
  app.use("/api/sessions", sessionRoutes);

  // SSE Chat endpoint
  app.post("/api/chat", async (req, res) => {
    const { message, projectId, sessionId, projectName } = req.body;

    if (!message) {
      return res.status(400).json({ message: "Message is required" });
    }

    // Get user from cookie (optional)
    let userId: number | undefined;
    const token = req.cookies?.vgit_token;
    if (token) {
      const user = await storage.getUserByToken(token);
      if (user) userId = user.id;
    }

    // Create or get project
    let activeProjectId = projectId;
    let projectDir: string;

    if (!activeProjectId) {
      const project = await projectService.createProject(
        userId,
        projectName || "New Project",
        message.slice(0, 200),
      );
      activeProjectId = project.id;
      projectDir = project.rootPath;
    } else {
      const project = await storage.getProject(activeProjectId);
      if (!project) {
        return res.status(404).json({ message: "Project not found" });
      }
      projectDir = project.rootPath;
    }

    // Create or get session
    let activeSessionId = sessionId;
    if (!activeSessionId) {
      const session = await storage.createSession({
        userId: userId ?? null,
        projectId: activeProjectId,
        title: message.slice(0, 100),
      });
      activeSessionId = session.id;
    }

    // Setup SSE
    res.writeHead(200, {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
    });

    // Send session/project info
    res.write(
      `event: session_info\ndata: ${JSON.stringify({
        sessionId: activeSessionId,
        projectId: activeProjectId,
        projectDir,
      })}\n\n`,
    );

    logger.info("chat", `Starting chat: session=${activeSessionId}, project=${activeProjectId}`);

    await streamChat(res, message, activeSessionId, activeProjectId, projectDir);

    res.end();
  });

  // Get project files tree
  app.get("/api/projects/:id/tree", async (req, res) => {
    try {
      const projectId = parseInt(req.params.id);
      const project = await storage.getProject(projectId);
      if (!project) return res.status(404).json({ message: "Project not found" });

      const files = await filesystemService.getProjectTree(project.rootPath);
      res.json({ files });
    } catch (error) {
      res.status(500).json({ message: "Failed to get project tree" });
    }
  });

  // Read a project file
  app.get("/api/projects/:id/file", async (req, res) => {
    try {
      const projectId = parseInt(req.params.id);
      const filePath = req.query.path as string;
      if (!filePath) return res.status(400).json({ message: "File path required" });

      const project = await storage.getProject(projectId);
      if (!project) return res.status(404).json({ message: "Project not found" });

      const content = await filesystemService.readFile(project.rootPath, filePath);
      res.json({ path: filePath, content });
    } catch (error) {
      res.status(500).json({ message: "Failed to read file" });
    }
  });

  // Download project zip
  app.get("/api/projects/:id/download", async (req, res) => {
    try {
      const projectId = parseInt(req.params.id);
      const zipPath = await projectService.zipProject(projectId);

      res.download(zipPath, path.basename(zipPath), (err) => {
        if (err) logger.error("download", "Download failed", err);
        // Clean up zip file after download
        fs.unlink(zipPath, () => {});
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to create download" });
    }
  });

  // List all projects
  app.get("/api/projects", async (req, res) => {
    try {
      const token = req.cookies?.vgit_token;
      if (!token) return res.json({ projects: [] });

      const user = await storage.getUserByToken(token);
      if (!user) return res.json({ projects: [] });

      const projects = await storage.getProjectsByUser(user.id);
      res.json({ projects });
    } catch (error) {
      res.status(500).json({ message: "Failed to list projects" });
    }
  });

  // Get single project
  app.get("/api/projects/:id", async (req, res) => {
    try {
      const projectId = parseInt(req.params.id);
      const project = await storage.getProject(projectId);
      if (!project) return res.status(404).json({ message: "Project not found" });

      const stats = await projectService.getProjectStats(projectId);
      res.json({ project, stats });
    } catch (error) {
      res.status(500).json({ message: "Failed to get project" });
    }
  });

  // Delete project
  app.delete("/api/projects/:id", async (req, res) => {
    try {
      const projectId = parseInt(req.params.id);
      await storage.deleteProject(projectId);
      res.json({ message: "Project deleted" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete project" });
    }
  });

  // Admin: request logs
  app.get("/api/admin/logs", async (req, res) => {
    try {
      const logs = await storage.getRequestLogs(100);
      res.json({ logs });
    } catch (error) {
      res.status(500).json({ message: "Failed to get logs" });
    }
  });
}
