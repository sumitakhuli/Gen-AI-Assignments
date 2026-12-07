// Sends sample requests to the running server and prints status + body.
// Watch the server terminal for [tool:start]/[tool:end] lines proving internal + external tools ran.
// Usage: npm start (in one terminal), then: npm run test:requests
const BASE_URL = process.env.BASE_URL || `http://localhost:${process.env.PORT || 3006}`;

const cases = [
  { name: "Phone under budget", body: { query: "Best smartphone for photography", budget: 50000, preferences: ["good camera", "120Hz display"] } },
  { name: "Noise-cancelling headphones", body: { query: "Noise cancelling headphones for long flights", budget: 30000, preferences: ["long battery", "comfortable"] } },
  { name: "Student laptop", body: { query: "Laptop for a computer science student", budget: 65000, preferences: ["16 GB RAM", "lightweight"] } },
  { name: "Out-of-stock item", body: { query: "Is the Samsung Galaxy Watch 7 a good buy? Compare with alternatives." } },
  { name: "Price check", body: { query: "Is your Sony WH-1000XM5 price competitive compared to Amazon and Flipkart?" } },
  { name: "Not in catalog", body: { query: "I want a 65-inch OLED TV", budget: 150000 } },
  { name: "Invalid: budget as string", body: { query: "Cheap earbuds", budget: "two thousand" }, expect: 400 },
  { name: "Invalid: negative budget", body: { query: "Gaming laptop", budget: -5 }, expect: 400 },
];

for (const c of cases) {
  const started = Date.now();
  const res = await fetch(`${BASE_URL}/api/shopping/advice`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(c.body),
  });
  const data = await res.json();
  console.log(`\n=== ${c.name} -> HTTP ${res.status} in ${Date.now() - started} ms${c.expect && c.expect !== res.status ? ` (expected ${c.expect})` : ""}`);
  console.log(JSON.stringify(data, null, 2));
}
