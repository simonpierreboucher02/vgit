import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { initDatabase } from "./db.js";
import { registerRoutes } from "./routes.js";
import { setupVite } from "./vite.js";
import { logger } from "./utils/logger.js";
import fs from "fs";
import path from "path";

const app = express();
const PORT = parseInt(process.env.PORT || "3000", 10);

// Ensure projects directory exists
const projectsDir = path.resolve("projects");
if (!fs.existsSync(projectsDir)) {
  fs.mkdirSync(projectsDir, { recursive: true });
}

// Middleware
app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: "10mb" }));
app.use(cookieParser());

// Initialize database
initDatabase();
logger.info("server", "Database initialized");

// Register API routes
registerRoutes(app);

// Setup Vite (dev) or static serving (prod)
await setupVite(app);

app.listen(PORT, "0.0.0.0", () => {
  logger.info("server", `vgit server running on http://localhost:${PORT}`);
});
