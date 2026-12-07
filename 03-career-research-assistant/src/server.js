import "dotenv/config";
import express from "express";
import { z } from "zod";
import { researchCareer } from "./careerAgent.js";
import { UpstreamError } from "./agentUtils.js";

const app = express();
app.use(express.json({ limit: "10kb" }));

const LEVELS = ["student", "fresher", "junior", "mid", "senior", "career-switcher"];

const researchSchema = z.object({
  query: z.string({ error: "query is required and must be a string" }).trim().min(5, "query must be at least 5 characters").max(500, "query must be at most 500 characters"),
  location: z.string().trim().min(2, "location must be at least 2 characters").max(100, "location must be at most 100 characters").optional(),
  experienceLevel: z.enum(LEVELS, { error: `experienceLevel must be one of: ${LEVELS.join(", ")}` }).optional(),
});

app.get("/health", (_req, res) => res.json({ status: "ok", service: "career-research-assistant" }));

app.post("/api/career/research", async (req, res) => {
  const parsed = researchSchema.safeParse(req.body ?? {});
  if (!parsed.success) {
    return res.status(400).json({
      error: "Invalid request",
      details: parsed.error.issues.map((i) => ({ field: i.path.join(".") || "body", message: i.message })),
    });
  }

  try {
    const { answer, toolCalls } = await researchCareer(parsed.data);
    return res.status(200).json({ response: answer, toolCalls });
  } catch (err) {
    console.error("[career] upstream error:", err.message);
    if (err instanceof UpstreamError) {
      return res.status(502).json({ error: "The AI research agent failed to produce an answer. Please try again." });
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

const PORT = Number(process.env.PORT) || 3003;
app.listen(PORT, () => console.log(`Career Research Assistant running on http://localhost:${PORT}`));
