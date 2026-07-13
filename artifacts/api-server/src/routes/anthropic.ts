import { Router, type IRouter } from "express";
import { anthropic } from "@workspace/integrations-anthropic-ai";
import { SendMessageBody } from "@workspace/api-zod";

const router: IRouter = Router();

const MAX_TOKENS_CAP = 2000;
const DEFAULT_MAX_TOKENS = 1500;
const MAX_MESSAGES = 40;
const MAX_TOTAL_CHARS = 60000;

router.post("/anthropic/messages", async (req, res) => {
  const parsed = SendMessageBody.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid request body" });
  }

  const { system, messages, maxTokens } = parsed.data;

  if (messages.length === 0) {
    return res.status(400).json({ error: "At least one message is required" });
  }
  if (messages.length > MAX_MESSAGES) {
    return res.status(400).json({ error: "Too many messages" });
  }
  const totalChars =
    (system?.length ?? 0) + messages.reduce((n, m) => n + m.content.length, 0);
  if (totalChars > MAX_TOTAL_CHARS) {
    return res.status(413).json({ error: "Request payload too large" });
  }

  const boundedMaxTokens = Math.min(
    Math.max(maxTokens && maxTokens > 0 ? maxTokens : DEFAULT_MAX_TOKENS, 1),
    MAX_TOKENS_CAP,
  );

  try {
    const message = await anthropic.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: boundedMaxTokens,
      system,
      messages: messages.map((m) => ({ role: m.role, content: m.content })),
    });

    const text = message.content
      .map((block) => (block.type === "text" ? block.text : ""))
      .join("");

    return res.json({ text });
  } catch (err) {
    req.log.error({ err }, "Anthropic request failed");
    return res
      .status(502)
      .json({ error: "The funding agent is temporarily unavailable. Please try again." });
  }
});

export default router;
