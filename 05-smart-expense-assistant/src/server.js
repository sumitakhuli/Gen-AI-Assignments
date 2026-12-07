import "dotenv/config";
import express from "express";
import { z } from "zod";
import { askExpenseAssistant } from "./expenseAgent.js";
import { UpstreamError } from "./agentUtils.js";

const app = express();
app.use(express.json({ limit: "10kb" }));

const expenseQuestionSchema = z.object({
  question: z.string({ error: "question is required and must be a string" }).trim().min(3, "question must be at least 3 characters").max(1000, "question must be at most 1000 characters"),
});

app.get("/health", (_req, res) => res.json({ status: "ok", service: "smart-expense-assistant" }));

app.post("/api/expenses/ask", async (req, res) => {
  const parsed = expenseQuestionSchema.safeParse(req.body ?? {});
  if (!parsed.success) {
    return res.status(400).json({
      error: "Invalid request",
      details: parsed.error.issues.map((i) => ({ field: i.path.join(".") || "body", message: i.message })),
    });
  }

  try {
    const { answer, toolCalls } = await askExpenseAssistant(parsed.data);
    return res.status(200).json({ response: answer, toolCalls });
  } catch (err) {
    console.error("[expenses] upstream error:", err.message);
    if (err instanceof UpstreamError) {
      return res.status(502).json({ error: "The expense agent failed to produce an answer. Please try again." });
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

const PORT = Number(process.env.PORT) || 3005;
app.listen(PORT, () => console.log(`Smart Expense Assistant running on http://localhost:${PORT}`));
