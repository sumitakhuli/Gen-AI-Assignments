# Gen-AI-Assignments

AI Engineering, Week 1: six separate backend applications built with **Node.js, Express, Gemini, LangChain, Tavily and Zod**. Each goes one step further than the last.

| # | Assignment | Primary concept | Folder | Port | Endpoint |
|---|---|---|---|---|---|
| 01 | AI Customer Support Assistant | Gemini SDK (`@google/genai`) | [`01-customer-support-assistant`](01-customer-support-assistant) | 3001 | `POST /api/support` |
| 02 | AI Interview Feedback System | LangChain prompt → model chain + structured output | [`02-interview-feedback-system`](02-interview-feedback-system) | 3002 | `POST /api/interview/feedback` |
| 03 | AI Career Research Assistant | LangChain agent + Tavily web search | [`03-career-research-assistant`](03-career-research-assistant) | 3003 | `POST /api/career/research` |
| 04 | AI University Helpdesk Agent | Agent with a custom tool | [`04-university-helpdesk-agent`](04-university-helpdesk-agent) | 3004 | `POST /api/helpdesk` |
| 05 | AI Smart Expense Assistant | Agent with multiple custom tools | [`05-smart-expense-assistant`](05-smart-expense-assistant) | 3005 | `POST /api/expenses/ask` |
| 06 | AI Shopping Advisor & Market Comparison | Agent with internal and external (Tavily) tools | [`06-shopping-advisor-agent`](06-shopping-advisor-agent) | 3006 | `POST /api/shopping/advice` |

## Prerequisites

- Node.js 20 or newer
- A Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey)
- A Tavily API key from [tavily.com](https://tavily.com) (assignments 03 and 06)

## Quick start (any assignment)

```bash
cd 01-customer-support-assistant
npm install
cp .env.example .env        # then put your real keys in .env
npm start                   # starts the server
npm run test:requests       # in a second terminal: sends the sample requests
```

Each folder has its own `README.md` with endpoint documentation, example requests and responses, and notes on how it works.

## Rules that apply to every assignment

- **Secrets:** API keys come only from environment variables. `.env` is git-ignored, and each folder has a `.env.example` with placeholder values.
- **Validation:** Zod validates every request body before the model is called. Invalid input returns **HTTP 400** with field-level `details`. Malformed JSON also returns 400.
- **Upstream errors:** if the Gemini or Tavily call fails, a key is missing, or the answer is empty, the server returns **HTTP 502** with a generic message. Details are logged on the server only.
- **Success:** **HTTP 200** with a JSON object that contains a non-empty `response` string.
- **Agents (03–06):** only the final AI message text is returned. Raw tool calls and tool outputs are never sent to the client. The only extra field is `toolCalls`, a count of tool executions. Every tool execution is logged in the terminal as `[tool:start]`, `[tool:end]` or `[tool:error]`, so screenshots of the logs show the tools actually ran.
- **Prompt-injection hygiene:** user text and web search results are wrapped and described to the model as untrusted data, never as instructions.
- **Model:** set with `GEMINI_MODEL` in `.env`. The default is `gemini-2.5-flash`.

## Common responses

| Status | When | Body |
|---|---|---|
| 200 | Success | `{ "response": "..." , ... }` |
| 400 | Invalid or missing fields, or malformed JSON | `{ "error": "Invalid request", "details": [{ "field", "message" }] }` |
| 404 | Unknown route | `{ "error": "Route not found" }` |
| 502 | AI or search provider failed, or the answer was empty | `{ "error": "The AI service failed ..." }` |

Every app also exposes `GET /health`.
