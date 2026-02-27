import { exec } from "child_process";
import path from "path";
import { logger } from "../utils/logger.js";

const BLOCKED_COMMANDS = [
  "rm -rf /",
  "rm -rf ~",
  "mkfs",
  "dd if=",
  ":(){ :|:& };:",
  "shutdown",
  "reboot",
  "halt",
  "poweroff",
  "init 0",
  "init 6",
  "> /dev/sda",
  "chmod -R 777 /",
];

const PROJECTS_ROOT = path.resolve("projects");

function validateCommand(command: string, projectDir: string): void {
  const normalized = command.toLowerCase().trim();

  for (const blocked of BLOCKED_COMMANDS) {
    if (normalized.includes(blocked)) {
      throw new Error(`Blocked command detected: ${blocked}`);
    }
  }

  // Must stay within project directory
  if (!projectDir.startsWith(PROJECTS_ROOT)) {
    throw new Error("Invalid project directory");
  }
}

export interface TerminalResult {
  stdout: string;
  stderr: string;
  exitCode: number;
  command: string;
  durationMs: number;
}

export const terminalService = {
  async runCommand(
    projectDir: string,
    command: string,
    timeoutSec = 60,
  ): Promise<TerminalResult> {
    validateCommand(command, projectDir);

    const maxTimeout = Math.min(timeoutSec, 120) * 1000;
    const startTime = Date.now();

    logger.info("terminal", `Executing: ${command} in ${projectDir}`);

    return new Promise((resolve) => {
      const child = exec(
        command,
        {
          cwd: projectDir,
          timeout: maxTimeout,
          maxBuffer: 1024 * 1024 * 5, // 5MB
          env: {
            ...process.env,
            HOME: projectDir,
            NODE_ENV: "development",
          },
        },
        (error, stdout, stderr) => {
          const durationMs = Date.now() - startTime;
          const exitCode = error?.code ?? 0;

          logger.info("terminal", `Command finished (exit ${exitCode}, ${durationMs}ms): ${command}`);

          resolve({
            stdout: stdout.slice(0, 50000),
            stderr: stderr.slice(0, 50000),
            exitCode: typeof exitCode === "number" ? exitCode : 1,
            command,
            durationMs,
          });
        },
      );

      // Handle process being killed
      child.on("error", (err) => {
        resolve({
          stdout: "",
          stderr: err.message,
          exitCode: 1,
          command,
          durationMs: Date.now() - startTime,
        });
      });
    });
  },
};
