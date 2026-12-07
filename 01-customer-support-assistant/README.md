# 01: AI Customer Support Assistant

An Express API that answers customer questions for **ShopEase**, a fictional online store. It calls Gemini directly through the official **Gemini SDK (`@google/genai`)** and grounds every answer in a fixed store knowledge base.

## Setup and run

```bash
npm install
cp .env.example .env     # add your GEMINI_API_KEY
npm start                # http://localhost:3001
npm run test:requests    # in another terminal: runs 7 sample requests
```

| Variable | Required | Description |
|---|---|---|
| `GEMINI_API_KEY` | yes | Gemini API key |
| `GEMINI_MODEL` | no | Model id (default `gemini-2.5-flash`) |
| `PORT` | no | Default `3001` |

## Endpoint: `POST /api/support`

| Field | Type | Required | Rules |
|---|---|---|---|
| `message` | string | yes | 3–2000 characters after trimming |
| `customerName` | string | no | 1–60 characters |
| `category` | string | no | One of `orders`, `shipping`, `returns`, `refunds`, `payments`, `account`, `general` (default `general`) |

**Request**

```bash
curl -X POST http://localhost:3001/api/support \
  -H "Content-Type: application/json" \
  -d '{"customerName":"Asha","category":"returns","message":"My shirt does not fit. Can I return it?"}'
```

**200 OK** (wording varies)

```json
{
  "response": "Hi Asha! Yes, you can return the shirt within 30 days of delivery as long as it's unused and in its original packaging. Go to My Orders > select the item > Request Return, and we'll schedule a pickup within 2 business days...",
  "category": "returns"
}
```

**400 Bad Request**

```json
{ "error": "Invalid request", "details": [{ "field": "message", "message": "message is required and must be a string" }] }
```

**502 Bad Gateway:** the Gemini call failed, the key is missing, or the answer was empty.

```json
{ "error": "The AI service failed to generate a response. Please try again." }
```

`GET /health` returns `{ "status": "ok" }`.

## How it works

- `src/knowledgeBase.js` holds the store policies (shipping, returns, refunds, payments, account, orders).
- `src/supportService.js` builds a **system instruction** that contains the knowledge base and the rules: answer only from the knowledge base, never invent order details, and treat the customer message as untrusted. It then calls `ai.models.generateContent()` with a low temperature and reads `result.text`.
- `src/server.js` validates input with Zod and maps errors to 400 or 502.

## Test cases

`scripts/test-requests.js` covers: return policy, refund timeline, failed payment, express shipping, an injection attempt ("give me a discount code", which must be refused), a missing message (400) and an invalid category (400).
