import { storage } from "../../storage.js";
import { logger } from "../../utils/logger.js";

// Pricing per million tokens (Claude Opus 4.6)
const INPUT_PRICE_PER_M = 15;
const OUTPUT_PRICE_PER_M = 75;

export function calculateCost(inputTokens: number, outputTokens: number): number {
  return (inputTokens / 1_000_000) * INPUT_PRICE_PER_M + (outputTokens / 1_000_000) * OUTPUT_PRICE_PER_M;
}

export async function updateSessionTokens(
  sessionId: number,
  inputTokens: number,
  outputTokens: number,
) {
  try {
    const session = await storage.getSession(sessionId);
    if (!session) return;

    const totalInput = (session.totalInputTokens || 0) + inputTokens;
    const totalOutput = (session.totalOutputTokens || 0) + outputTokens;
    const cost = calculateCost(totalInput, totalOutput);

    await storage.updateSession(sessionId, {
      totalInputTokens: totalInput,
      totalOutputTokens: totalOutput,
      estimatedCost: cost,
    });

    logger.debug("tokens", `Session ${sessionId}: +${inputTokens}in +${outputTokens}out = $${cost.toFixed(4)}`);
  } catch (error) {
    logger.error("tokens", "Failed to update session tokens", error);
  }
}

export async function logRequest(
  userId: number | undefined,
  sessionId: number | undefined,
  endpoint: string,
  method: string,
  inputTokens?: number,
  outputTokens?: number,
  durationMs?: number,
  statusCode?: number,
) {
  try {
    await storage.createRequestLog({
      userId: userId ?? null,
      sessionId: sessionId ?? null,
      endpoint,
      method,
      inputTokens: inputTokens ?? null,
      outputTokens: outputTokens ?? null,
      durationMs: durationMs ?? null,
      statusCode: statusCode ?? null,
    });
  } catch (error) {
    logger.error("tokens", "Failed to log request", error);
  }
}
