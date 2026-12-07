import "dotenv/config";
import express from "express";
import { z } from "zod";
import { CATEGORIES } from "./knowledgeBase.js";
import { generateSupportReply, UpstreamError } from "./supportService.js";

const app = express();
app.use(express.json({ limit: "10kb" }));

const supportSchema = z.object({
  message: z.string({ error: "message is required and must be a string" }).trim().min(3, "message must be at least 3 characters").max(2000, "message must be at most 2000 characters"),
  customerName: z.string().trim().min(1).max(60).optional(),
  category: z.enum(CATEGORIES, { error: `category must be one of: ${CATEGORIES.join(", ")}` }).default("general"),
});

app.get("/health", (_req, res) => res.json({ status: "ok", service: "customer-support-assistant" }));

app.post("/api/support", async (req, res) => {
  const parsed = supportSchema.safeParse(req.body ?? {});
  if (!parsed.success) {
    return res.status(400).json({
      error: "Invalid request",
      details: parsed.error.issues.map((i) => ({ field: i.path.join(".") || "body", message: i.message })),
    });
  }

  try {
    const response = await generateSupportReply(parsed.data);
    return res.status(200).json({ response, category: parsed.data.category });
  } catch (err) {
    console.error("[support] upstream error:", err.message);
    if (err instanceof UpstreamError) {
      return res.status(502).json({ error: "The AI service failed to generate a response. Please try again." });
    }
    return res.status(500).json({ error: "Internal server error" });
  }
});

app.use((_req, res) => res.status(404).json({ error: "Route not found" }));

// Malformed JSON and other unexpected errors
app.use((err, _req, res, _next) => {
  if (err.type === "entity.parse.failed") return res.status(400).json({ error: "Request body must be valid JSON" });
  if (err.type === "entity.too.large") return res.status(413).json({ error: "Request body is too large" });
  console.error("[server] unexpected error:", err);
  return res.status(500).json({ error: "Internal server error" });
});

const PORT = Number(process.env.PORT) || 3001;
app.listen(PORT, () => console.log(`Customer Support Assistant running on http://localhost:${PORT}`));
