# 05: AI Smart Expense Assistant

An Express API where a **LangChain agent** answers natural-language questions about a user's expenses and budgets. It chooses among **four custom tools**. All arithmetic runs in code, so totals and percentages are exact and never hallucinated.

## Setup and run

```bash
npm install
cp .env.example .env     # add your GEMINI_API_KEY
npm start                # http://localhost:3005
npm run test:requests    # in another terminal: runs 8 sample requests
```

| Variable | Required | Description |
|---|---|---|
| `GEMINI_API_KEY` | yes | Gemini API key |
| `GEMINI_MODEL` | no | Default `gemini-2.5-flash` |
| `PORT` | no | Default `3005` |

## Endpoint: `POST /api/expenses/ask`

| Field | Type | Required | Rules |
|---|---|---|---|
| `question` | string | yes | 3–1000 characters |

**Request**

```bash
curl -X POST http://localhost:3005/api/expenses/ask \
  -H "Content-Type: application/json" \
  -d '{"question":"By what percent did my food spending change from October to November?"}'
```

**200 OK** (wording varies)

```json
{
  "response": "Your food spending rose from Rs. 3,950 in October to Rs. 7,150 in November, an increase of 81.01%. Tip: ...",
  "toolCalls": 3
}
```

**400:** invalid input. **502:** the agent or Gemini failed, or the answer was empty.

## Custom tools (`src/expenseTools.js`)

| Tool | Purpose | Input |
|---|---|---|
| `get_expenses` | List transactions with count and exact total | `month?` (YYYY-MM), `category?`, `minAmount?` |
| `get_spending_summary` | Totals per category and the top category | `month?` |
| `check_budget` | Budget vs spent, remaining, % used, status (`within_budget`, `near_limit` ≥ 80%, `over_budget`) | `month`, `category?` |
| `calculate` | Exact math: `add`, `subtract`, `multiply`, `divide`, `percent_of`, `percent_change` | `operation`, `a`, `b` |

- Starter data is in `src/expenseData.js`: 27 transactions from Oct–Dec 2026 and monthly budgets for 7 categories, in INR.
- Each tool is a pure function wrapped by `loggedTool()`. Bad input, such as `month: "Nov"`, comes back to the model as an error it can read and correct, so the request does not crash.
- The system prompt makes the agent use the tools for every number, pick the right tool for each part of a question, and never do math itself.

## Proving tool execution

```
[tool:start] get_expenses input={"month":"2026-10","category":"food"}
[tool:end]   get_expenses ok (0 ms, 402 chars)
[tool:start] get_expenses input={"month":"2026-11","category":"food"}
[tool:end]   get_expenses ok (0 ms, 655 chars)
[tool:start] calculate input={"operation":"percent_change","a":3950,"b":7150}
[tool:end]   calculate ok (0 ms, 63 chars)
[expense-agent] completed with 3 tool call(s), 8 messages
```

## Reference values for checking answers

| Question | Correct value |
|---|---|
| Total spent, November 2026 | Rs. 27,118 across 12 transactions; top category food (Rs. 7,150) |
| Over budget, November 2026 | transport (3,650 / 3,000) and entertainment (3,200 / 2,500) |
| Food, Oct → Nov | 3,950 → 7,150, +81.01% |
| Expenses ≥ Rs. 3,000, November | E010 3,900 · E014 3,200 · E016 4,299 · E020 3,100 |

## Test cases

Monthly breakdown, last-month budget check, month-over-month % change, filtered transactions, remaining budget this month, an injection or unknown-category question, a missing question (400) and a question that is too long (400).
