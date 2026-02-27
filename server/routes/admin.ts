import { Router } from "express";
import { storage } from "../storage.js";

const router = Router();

// Get request logs
router.get("/logs", async (_req, res) => {
  try {
    const logs = await storage.getRequestLogs(100);
    res.json({ logs });
  } catch (error) {
    res.status(500).json({ message: "Failed to get logs" });
  }
});

export default router;
