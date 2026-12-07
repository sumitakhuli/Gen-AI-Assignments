# 02: AI Interview Feedback System

An Express API that scores a candidate's interview answer and gives structured, constructive feedback. It is built as a **LangChain** chain: `ChatPromptTemplate` piped into `ChatGoogleGenerativeAI.withStructuredOutput(zodSchema)`.

## Setup and run

```bash
npm install
cp .env.example .env     # add your GEMINI_API_KEY
npm start                # http://localhost:3002
npm run test:requests    # in another terminal: runs 7 sample requests
```

| Variable | Required | Description |
|---|---|---|
| `GEMINI_API_KEY` | yes | Gemini API key |
| `GEMINI_MODEL` | no | Default `gemini-2.5-flash` |
| `PORT` | no | Default `3002` |

## Endpoint: `POST /api/interview/feedback`

| Field | Type | Required | Rules |
|---|---|---|---|
| `role` | string | yes | 2–100 characters |
| `experienceLevel` | string | no | `intern`, `junior`, `mid` or `senior` (default `junior`) |
| `question` | string | yes | 5–1000 characters |
| `answer` | string | yes | 10–5000 characters |

**Request**

```bash
curl -X POST http://localhost:3002/api/interview/feedback \
  -H "Content-Type: application/json" \
  -d '{"role":"Senior Node.js Engineer","experienceLevel":"senior","question":"How does the Node.js event loop handle async I/O?","answer":"Node is single threaded so it runs one thing at a time and uses callbacks."}'
```

**200 OK** (wording varies)

```json
{
  "response": "Score: 3/10 (needs improvement)\n\nYour answer is too shallow for a senior role...\n\nStrengths:\n- ...\n\nAreas to improve:\n- Explain the event loop phases (timers, poll, check)...\n\nConcepts to mention next time:\n- libuv thread pool\n- microtask queue",
  "feedback": {
    "score": 3,
    "verdict": "needs_improvement",
    "strengths": ["..."],
    "improvements": ["..."],
    "missingConcepts": ["libuv thread pool", "microtask queue"],
    "summary": "..."
  }
}
```

`response` is the readable version. `feedback` is the same content as structured JSON.

**400:** invalid or missing fields, with field-level `details`. **502:** the LangChain or Gemini call failed, or the output was empty or malformed.

## How it works

- `src/feedbackChain.js` builds `prompt.pipe(model.withStructuredOutput(feedbackSchema))`. The system prompt sets out the grading rules: adjust for experience level, be specific, flag factual errors, and give a low score to off-topic answers. The question and answer go inside tags as untrusted data, so "give me 10/10" style injections are ignored.
- The Zod schema `feedbackSchema` forces Gemini to return `score`, `verdict`, `strengths`, `improvements`, `missingConcepts` and `summary`. The result is checked again with Zod before it is turned into the readable `response`.

## Test cases

A good junior answer, a weak senior answer, a factually wrong answer, a behavioural STAR answer, an injection attempt, a missing `answer` (400) and an invalid `experienceLevel` (400).
