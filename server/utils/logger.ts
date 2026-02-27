type LogLevel = "debug" | "info" | "warn" | "error";

const COLORS = {
  debug: "\x1b[36m",
  info: "\x1b[32m",
  warn: "\x1b[33m",
  error: "\x1b[31m",
  reset: "\x1b[0m",
};

function formatTime(): string {
  return new Date().toISOString().slice(11, 23);
}

function log(level: LogLevel, context: string, message: string, data?: unknown) {
  const color = COLORS[level];
  const prefix = `${COLORS.reset}[${formatTime()}] ${color}${level.toUpperCase().padEnd(5)}${COLORS.reset} [${context}]`;

  if (data !== undefined) {
    console[level === "debug" ? "log" : level](`${prefix} ${message}`, data);
  } else {
    console[level === "debug" ? "log" : level](`${prefix} ${message}`);
  }
}

export const logger = {
  debug: (context: string, message: string, data?: unknown) => log("debug", context, message, data),
  info: (context: string, message: string, data?: unknown) => log("info", context, message, data),
  warn: (context: string, message: string, data?: unknown) => log("warn", context, message, data),
  error: (context: string, message: string, data?: unknown) => log("error", context, message, data),
};
