import { Router } from "express";
import { storage } from "../storage.js";

const router = Router();

// Get user sessions
router.get("/", async (req, res) => {
  try {
    const token = req.cookies?.vgit_token;
    if (!token) return res.status(401).json({ message: "Not authenticated" });

    const user = await storage.getUserByToken(token);
    if (!user) return res.status(401).json({ message: "Invalid token" });

    const sessions = await storage.getSessionsByUser(user.id);
    res.json({ sessions });
  } catch (error) {
    res.status(500).json({ message: "Failed to get sessions" });
  }
});

// Get session messages
router.get("/:id/messages", async (req, res) => {
  try {
    const sessionId = parseInt(req.params.id);
    const session = await storage.getSession(sessionId);
    if (!session) return res.status(404).json({ message: "Session not found" });

    const messages = await storage.getMessagesBySession(sessionId);
    res.json({ session, messages });
  } catch (error) {
    res.status(500).json({ message: "Failed to get messages" });
  }
});

export default router;
