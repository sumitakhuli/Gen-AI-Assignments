import "dotenv/config";
import express from "express";
import { z } from "zod";
import { getShoppingAdvice } from "./shoppingAgent.js";
import { UpstreamError } from "./agentUtils.js";

const app = express();
app.use(express.json({ limit: "10kb" }));

const adviceSchema = z.object({
  query: z.string({ error: "query is required and must be a string" }).trim().min(5, "query must be at least 5 characters").max(500, "query must be at most 500 characters"),
  budget: z.number({ error: "budget must be a number (INR)" }).positive("budget must be greater than 0").max(10_000_000, "budget is unrealistically large").optional(),
  preferences: z.array(z.string().trim().min(1).max(100), { error: "preferences must be an array of strings" }).max(10, "at most 10 preferences").optional(),
});

app.get("/health", (_req, res) => res.json({ status: "ok", service: "shopping-advisor-agent" }));

app.post("/api/shopping/advice", async (req, res) => {
  const parsed = adviceSchema.safeParse(req.body ?? {});
  if (!parsed.success) {
    return res.status(400).json({
      error: "Invalid request",
      details: parsed.error.issues.map((i) => ({ field: i.path.join(".") || "body", message: i.message })),
    });
  }

  try {
    const { answer, toolCalls } = await getShoppingAdvice(parsed.data);
    return res.status(200).json({ response: answer, toolCalls });
  } catch (err) {
    console.error("[shopping] upstream error:", err.message);
    if (err instanceof UpstreamError) {
      return res.status(502).json({ error: "The shopping agent failed to produce advice. Please try again." });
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

const PORT = Number(process.env.PORT) || 3006;
app.listen(PORT, () => console.log(`Shopping Advisor Agent running on http://localhost:${PORT}`));
