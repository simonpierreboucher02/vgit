import { Router } from "express";
import { nanoid } from "nanoid";
import { storage } from "../storage.js";
import { logger } from "../utils/logger.js";

const router = Router();

// Generate token
router.post("/signup", async (req, res) => {
  try {
    const { displayName } = req.body;
    const token = `vgit-${nanoid(8)}`;

    const user = await storage.createUser({
      token,
      displayName: displayName || "Anonymous",
    });

    res.cookie("vgit_token", token, {
      httpOnly: true,
      maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
      sameSite: "lax",
    });

    logger.info("auth", `User created: ${user.id}`);
    res.json({ user, token });
  } catch (error) {
    logger.error("auth", "Signup failed", error);
    res.status(500).json({ message: "Failed to create account" });
  }
});

// Login with token
router.post("/login", async (req, res) => {
  try {
    const { token } = req.body;
    if (!token || !token.startsWith("vgit-")) {
      return res.status(400).json({ message: "Invalid token format. Expected vgit-XXXXXXXX" });
    }

    const user = await storage.getUserByToken(token);
    if (!user) {
      return res.status(401).json({ message: "Invalid token" });
    }

    await storage.updateUserLastLogin(user.id);

    res.cookie("vgit_token", token, {
      httpOnly: true,
      maxAge: 30 * 24 * 60 * 60 * 1000,
      sameSite: "lax",
    });

    logger.info("auth", `User logged in: ${user.id}`);
    res.json({ user });
  } catch (error) {
    logger.error("auth", "Login failed", error);
    res.status(500).json({ message: "Login failed" });
  }
});

// Get current user
router.get("/me", async (req, res) => {
  try {
    const token = req.cookies?.vgit_token;
    if (!token) {
      return res.status(401).json({ message: "Not authenticated" });
    }

    const user = await storage.getUserByToken(token);
    if (!user) {
      return res.status(401).json({ message: "Invalid token" });
    }

    res.json({ user });
  } catch (error) {
    res.status(500).json({ message: "Failed to get user" });
  }
});

// Logout
router.post("/logout", (_req, res) => {
  res.clearCookie("vgit_token");
  res.json({ message: "Logged out" });
});

export default router;
