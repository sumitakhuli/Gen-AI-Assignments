# 03: AI Career Research Assistant

An Express API backed by a **LangChain agent** (`createAgent`) that researches career questions on the live web with **Tavily**. It returns a structured answer covering the role, skills, salary, outlook and learning path, and lists its sources.

## Setup and run

```bash
npm install
cp .env.example .env     # add GEMINI_API_KEY and TAVILY_API_KEY
npm start                # http://localhost:3003
npm run test:requests    # in another terminal: runs 7 sample requests
```

| Variable | Required | Description |
|---|---|---|
| `GEMINI_API_KEY` | yes | Gemini API key |
| `TAVILY_API_KEY` | yes | Tavily search API key |
| `GEMINI_MODEL` | no | Default `gemini-2.5-flash` |
| `PORT` | no | Default `3003` |

## Endpoint: `POST /api/career/research`

| Field | Type | Required | Rules |
|---|---|---|---|
| `query` | string | yes | 5–500 characters |
| `location` | string | no | 2–100 characters, e.g. `"India"` |
| `experienceLevel` | string | no | `student`, `fresher`, `junior`, `mid`, `senior` or `career-switcher` |

**Request**

```bash
curl -X POST http://localhost:3003/api/career/research \
  -H "Content-Type: application/json" \
  -d '{"query":"How do I become a data engineer and what is the salary?","location":"India","experienceLevel":"fresher"}'
```

**200 OK** (wording varies)

```json
{
  "response": "1. Overview\nData engineers build and maintain data pipelines...\n\n3. Salary range\nFreshers in India typically earn around Rs. 5–9 LPA (approximate)...\n\n6. Sources\n- https://...\n- https://...",
  "toolCalls": 3
}
```

**400:** invalid input. **502:** the agent, Gemini or Tavily failed, a key is missing, or the final answer was empty.

## How it works

- `src/careerAgent.js` creates `createAgent({ model, tools: [web_search], systemPrompt })`.
- `web_search` is a custom wrapper around `TavilySearch`. It logs each execution, trims the results to title, URL and content, and labels them as **untrusted web content**.
- The system prompt makes the agent run 2–4 focused searches (outlook, skills, salary for the location), ground every claim in the results, and list source URLs.
- `src/agentUtils.js` holds `runAgent()`, which invokes the agent and returns **only the text of the final AI message**. Tool calls and raw search results never reach the client.

## Proving tool execution

The server terminal shows lines like these for each request:

```
[tool:start] web_search input={"query":"data engineer salary India fresher 2026"}
[tool:end]   web_search ok (1432 ms, 3810 chars)
[tool:start] web_search input={"query":"data engineer skills demand India"}
[tool:end]   web_search ok (1210 ms, 3655 chars)
[career-agent] completed with 3 tool call(s), 8 messages
```

## Test cases

Data engineer in India, QA to DevOps career switch, AI/ML demand in the US, entry-level cybersecurity certifications, PM vs SDE growth, a query that is too short (400) and an invalid `experienceLevel` (400).
