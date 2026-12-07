# 06: AI Shopping Advisor and Market Comparison Agent

An Express API where a **LangChain agent** recommends electronics from **TechKart**, a fictional store, and compares their prices with the market. It combines **internal tools** (the store's catalog) with an **external tool** (Tavily web search for current market prices and reviews).

## Setup and run

```bash
npm install
cp .env.example .env     # add GEMINI_API_KEY and TAVILY_API_KEY
npm start                # http://localhost:3006
npm run test:requests    # in another terminal: runs 8 sample requests
```

| Variable | Required | Description |
|---|---|---|
| `GEMINI_API_KEY` | yes | Gemini API key |
| `TAVILY_API_KEY` | yes | Tavily search API key |
| `GEMINI_MODEL` | no | Default `gemini-2.5-flash` |
| `PORT` | no | Default `3006` |

## Endpoint: `POST /api/shopping/advice`

| Field | Type | Required | Rules |
|---|---|---|---|
| `query` | string | yes | 5–500 characters |
| `budget` | number | no | INR, greater than 0 |
| `preferences` | string[] | no | Up to 10 items, each 1–100 characters |

**Request**

```bash
curl -X POST http://localhost:3006/api/shopping/advice \
  -H "Content-Type: application/json" \
  -d '{"query":"Best smartphone for photography","budget":50000,"preferences":["good camera","120Hz display"]}'
```

**200 OK** (wording varies)

```json
{
  "response": "Top pick: Google Pixel 9a (P202), Rs. 49,999 at TechKart, rated 4.5, in stock...\nAlternatives: Samsung Galaxy S24 FE (Rs. 39,999)...\nPrice comparison: Market listings show the Pixel 9a at around Rs. 49,999 on Flipkart (source: https://...)...\nFinal advice: ...",
  "toolCalls": 5
}
```

**400:** invalid input, for example `budget: "two thousand"`. **502:** the agent, Gemini or Tavily failed, a key is missing, or the answer was empty.

## Tools (`src/shoppingTools.js`)

| Tool | Type | Purpose |
|---|---|---|
| `search_catalog` | internal | Search the TechKart catalog by keywords, category, `maxPrice` and `inStockOnly`. Results are sorted by rating |
| `get_product_details` | internal | Full specs, warranty and stock for one product id |
| `search_market_prices` | external (Tavily) | Current prices and reviews at other retailers |

- The catalog is in `src/catalog.js`: 14 products across headphones, smartphones, laptops and smartwatches, some out of stock.
- Internal data is treated as authoritative for TechKart. Web prices are labelled approximate, must cite a URL, and are treated as **untrusted data**.
- The system prompt sets the workflow: search the catalog, then get details, then check market prices, then recommend. It also requires the agent to respect the budget, say so honestly when another retailer is cheaper, and suggest an alternative when an item is out of stock.

## Proving tool execution

```
[tool:start] search_catalog input={"category":"smartphones","maxPrice":50000,"inStockOnly":true}
[tool:end]   search_catalog ok (1 ms, 512 chars)
[tool:start] get_product_details input={"productId":"P202"}
[tool:end]   get_product_details ok (0 ms, 290 chars)
[tool:start] search_market_prices input={"query":"Google Pixel 9a price India"}
[tool:end]   search_market_prices ok (1650 ms, 3402 chars)
[shopping-agent] completed with 5 tool call(s), 12 messages
```

## Test cases

A phone under Rs. 50k, ANC headphones, a student laptop, an out-of-stock smartwatch, a Sony XM5 price check against Amazon and Flipkart, a product that isn't in the catalog (OLED TV), `budget` sent as a string (400) and a negative budget (400).
