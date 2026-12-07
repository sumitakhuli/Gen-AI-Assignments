import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { tool } from "langchain";

export class UpstreamError extends Error {}

export function createGeminiModel() {
  if (!process.env.GEMINI_API_KEY) throw new UpstreamError("GEMINI_API_KEY is not configured");
  return new ChatGoogleGenerativeAI({
    model: process.env.GEMINI_MODEL || "gemini-2.5-flash",
    apiKey: process.env.GEMINI_API_KEY,
    temperature: 0.2,
  });
}

/** Text of a message whose content may be a string or an array of content blocks. */
export function messageText(message) {
  const content = message?.content;
  if (typeof content === "string") return content.trim();
  if (Array.isArray(content)) {
    return content
      .map((part) => (typeof part === "string" ? part : part?.type === "text" ? part.text ?? "" : ""))
      .join("")
      .trim();
  }
  return "";
}

const messageType = (m) => m?.type ?? m?._getType?.();

/** Final answer = text of the last AI message that is not requesting more tool calls. */
export function extractFinalAnswer(messages = []) {
  for (let i = messages.length - 1; i >= 0; i--) {
    const m = messages[i];
    if (messageType(m) === "ai" && !m.tool_calls?.length) {
      const text = messageText(m);
      if (text) return text;
    }
  }
  return "";
}

/**
 * Wraps a function as a LangChain tool that logs every execution to the terminal
 * and turns thrown errors into a message the model can read (instead of crashing the agent).
 */
export function loggedTool(fn, { name, description, schema }) {
  return tool(
    async (input) => {
      const started = Date.now();
      console.log(`[tool:start] ${name} input=${JSON.stringify(input)}`);
      try {
        const output = await fn(input);
        const text = typeof output === "string" ? output : JSON.stringify(output);
        console.log(`[tool:end]   ${name} ok (${Date.now() - started} ms, ${text.length} chars)`);
        return text;
      } catch (err) {
        console.error(`[tool:error] ${name} failed: ${err.message}`);
        return JSON.stringify({ error: `${name} failed: ${err.message}` });
      }
    },
    { name, description, schema }
  );
}

/** Invokes an agent with one user message and returns only the final AI text. */
export async function runAgent(agent, userContent, label = "agent") {
  let result;
  try {
    result = await agent.invoke(
      { messages: [{ role: "user", content: userContent }] },
      { recursionLimit: 20 }
    );
  } catch (err) {
    throw new UpstreamError(`${label} invocation failed: ${err.message}`);
  }

  const toolCalls = result.messages.filter((m) => messageType(m) === "tool").length;
  console.log(`[${label}] completed with ${toolCalls} tool call(s), ${result.messages.length} messages`);

  const answer = extractFinalAnswer(result.messages);
  if (!answer) throw new UpstreamError(`${label} returned an empty final answer`);
  return { answer, toolCalls };
}
