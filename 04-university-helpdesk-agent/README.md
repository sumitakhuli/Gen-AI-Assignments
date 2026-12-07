# 04: AI University Helpdesk Agent

An Express API for student questions at **Northbridge University**, a fictional university. A **LangChain agent** answers using one **custom tool**, `search_university_records`, which looks up official university data covering courses, fees, deadlines, facilities and contacts.

## Setup and run

```bash
npm install
cp .env.example .env     # add your GEMINI_API_KEY
npm start                # http://localhost:3004
npm run test:requests    # in another terminal: runs 8 sample requests
```

| Variable | Required | Description |
|---|---|---|
| `GEMINI_API_KEY` | yes | Gemini API key |
| `GEMINI_MODEL` | no | Default `gemini-2.5-flash` |
| `PORT` | no | Default `3004` |

## Endpoint: `POST /api/helpdesk`

| Field | Type | Required | Rules |
|---|---|---|---|
| `question` | string | yes | 3–1000 characters |
| `studentName` | string | no | 1–60 characters |

**Request**

```bash
curl -X POST http://localhost:3004/api/helpdesk \
  -H "Content-Type: application/json" \
  -d '{"question":"Can I take Machine Learning next semester? I have only completed CS101."}'
```

**200 OK** (wording varies)

```json
{
  "response": "Not yet. CS340 Machine Learning (Dr. Rohan Mehta, Tue/Thu 13:00-14:30) requires CS201 and MA201. You've completed CS101, so you'd first need CS201, which currently has 0 seats, and MA201 (20 seats)...",
  "toolCalls": 2
}
```

**400:** invalid input. **502:** the agent or Gemini failed, or the answer was empty.

## The custom tool

| | |
|---|---|
| Name | `search_university_records` |
| Input | `category`: one of `courses`, `fees`, `deadlines`, `facilities`, `contacts`, `all`. `keyword` (optional): case-insensitive, e.g. `CS201`, `hostel`, `Rao` |
| Output | `{ found, matches: { <category>: [records] } }` or `{ found: 0, message }` |
| Code | `searchUniversityRecords()` in `src/helpdeskAgent.js`. It is a pure function, so it can be tested without the model |
| Data | `src/universityData.js` |

The system prompt makes the agent always call the tool before answering, answer only from the tool results, point students to the right office when something isn't in the records, and flag issues such as unmet prerequisites, full courses or passed deadlines.

## Proving tool execution

```
[tool:start] search_university_records input={"category":"courses","keyword":"CS340"}
[tool:end]   search_university_records ok (1 ms, 291 chars)
[tool:start] search_university_records input={"category":"courses","keyword":"CS201"}
[tool:end]   search_university_records ok (0 ms, 303 chars)
[helpdesk-agent] completed with 2 tool call(s), 6 messages
```

## Test cases

Course instructor and schedule, prerequisites and seats, hostel fee and due date, library rules, registration and exam deadlines, a question that isn't in the records (PhD in Astrophysics), a blank question (400) and a question of the wrong type (400).
