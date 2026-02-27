import type { Express } from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { logger } from "./utils/logger.js";

export async function setupVite(app: Express) {
  if (process.env.NODE_ENV === "production") {
    const distPath = path.resolve("dist/public");
    if (fs.existsSync(distPath)) {
      const { default: express } = await import("express");
      app.use(express.static(distPath));
      app.get("*", (_req, res) => {
        res.sendFile(path.join(distPath, "index.html"));
      });
    }
    logger.info("vite", "Serving production build from dist/public");
  } else {
    const { createServer } = await import("vite");
    const vite = await createServer({
      configFile: path.resolve("vite.config.ts"),
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    logger.info("vite", "Vite dev server middleware attached");
  }
}
