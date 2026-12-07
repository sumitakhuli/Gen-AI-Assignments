import "dotenv/config";
import express from "express";
import { z } from "zod";
import { answerStudentQuestion } from "./helpdeskAgent.js";
import { UpstreamError } from "./agentUtils.js";

const app = express();
app.use(express.json({ limit: "10kb" }));

const helpdeskSchema = z.object({
  question: z.string({ error: "question is required and must be a string" }).trim().min(3, "question must be at least 3 characters").max(1000, "question must be at most 1000 characters"),
  studentName: z.string().trim().min(1).max(60, "studentName must be at most 60 characters").optional(),
});

app.get("/health", (_req, res) => res.json({ status: "ok", service: "university-helpdesk-agent" }));

app.post("/api/helpdesk", async (req, res) => {
  const parsed = helpdeskSchema.safeParse(req.body ?? {});
  if (!parsed.success) {
    return res.status(400).json({
      error: "Invalid request",
      details: parsed.error.issues.map((i) => ({ field: i.path.join(".") || "body", message: i.message })),
    });
  }

  try {
    const { answer, toolCalls } = await answerStudentQuestion(parsed.data);
    return res.status(200).json({ response: answer, toolCalls });
  } catch (err) {
    console.error("[helpdesk] upstream error:", err.message);
    if (err instanceof UpstreamError) {
      return res.status(502).json({ error: "The helpdesk agent failed to produce an answer. Please try again." });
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

const PORT = Number(process.env.PORT) || 3004;
app.listen(PORT, () => console.log(`University Helpdesk Agent running on http://localhost:${PORT}`));
