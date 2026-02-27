import { Router } from "express";
import { storage } from "../storage.js";
import { projectService } from "../services/projectService.js";
import { filesystemService } from "../services/filesystemService.js";
import path from "path";
import fs from "fs";

const router = Router();

// List projects
router.get("/", async (req, res) => {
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

// Get project with stats
router.get("/:id", async (req, res) => {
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

// Get project file tree
router.get("/:id/tree", async (req, res) => {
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

// Read a file
router.get("/:id/file", async (req, res) => {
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

// Download project
router.get("/:id/download", async (req, res) => {
  try {
    const projectId = parseInt(req.params.id);
    const zipPath = await projectService.zipProject(projectId);

    res.download(zipPath, path.basename(zipPath), () => {
      fs.unlink(zipPath, () => {});
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to create download" });
  }
});

// Delete project
router.delete("/:id", async (req, res) => {
  try {
    const projectId = parseInt(req.params.id);
    await storage.deleteProject(projectId);
    res.json({ message: "Project deleted" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete project" });
  }
});

export default router;
