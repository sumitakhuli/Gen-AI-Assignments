import "dotenv/config";
import express from "express";
import { z } from "zod";
import { generateFeedback, UpstreamError } from "./feedbackChain.js";

const app = express();
app.use(express.json({ limit: "20kb" }));

const LEVELS = ["intern", "junior", "mid", "senior"];

const feedbackRequestSchema = z.object({
  role: z.string({ error: "role is required and must be a string" }).trim().min(2, "role must be at least 2 characters").max(100, "role must be at most 100 characters"),
  experienceLevel: z.enum(LEVELS, { error: `experienceLevel must be one of: ${LEVELS.join(", ")}` }).default("junior"),
  question: z.string({ error: "question is required and must be a string" }).trim().min(5, "question must be at least 5 characters").max(1000, "question must be at most 1000 characters"),
  answer: z.string({ error: "answer is required and must be a string" }).trim().min(10, "answer must be at least 10 characters").max(5000, "answer must be at most 5000 characters"),
});

app.get("/health", (_req, res) => res.json({ status: "ok", service: "interview-feedback-system" }));

app.post("/api/interview/feedback", async (req, res) => {
  const parsed = feedbackRequestSchema.safeParse(req.body ?? {});
  if (!parsed.success) {
    return res.status(400).json({
      error: "Invalid request",
      details: parsed.error.issues.map((i) => ({ field: i.path.join(".") || "body", message: i.message })),
    });
  }

  try {
    const { response, feedback } = await generateFeedback(parsed.data);
    return res.status(200).json({ response, feedback });
  } catch (err) {
    console.error("[feedback] upstream error:", err.message);
    if (err instanceof UpstreamError) {
      return res.status(502).json({ error: "The AI service failed to generate feedback. Please try again." });
    }
    return res.status(500).json({ error: "Internal server error" });
  }
});

app.use((_req, res) => res.status(404).json({ error: "Route not found" }));

app.use((err, _req, res, _next) => {
  if (err.type === "entity.parse.failed") return res.status(400).json({ error: "Request body must be valid JSON" });
  if (err.type === "entity.too.large") return res.status(413).json({ error: "Request body is too large" });
  console.error("[server] unexpected error:", err);
  return res.status(500).json({ error: "Internal server error" });
});

const PORT = Number(process.env.PORT) || 3002;
app.listen(PORT, () => console.log(`Interview Feedback System running on http://localhost:${PORT}`));
