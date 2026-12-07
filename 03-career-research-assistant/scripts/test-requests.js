// Sends sample requests to the running server and prints status + body.
// Watch the server terminal for [tool:start]/[tool:end] lines proving web_search ran.
// Usage: npm start (in one terminal), then: npm run test:requests
const BASE_URL = process.env.BASE_URL || `http://localhost:${process.env.PORT || 3003}`;

const cases = [
  { name: "Data engineer in India", body: { query: "What does it take to become a data engineer and what is the salary?", location: "India", experienceLevel: "fresher" } },
  { name: "Career switch to cloud", body: { query: "I'm a manual QA tester. How can I switch to a cloud/DevOps engineer role?", location: "Bengaluru", experienceLevel: "career-switcher" } },
  { name: "AI engineer demand", body: { query: "Is AI/ML engineering a good career in 2026? Which skills are most in demand?", location: "United States" } },
  { name: "Certifications", body: { query: "Which cybersecurity certifications are most valued for entry-level SOC analyst jobs?", experienceLevel: "student" } },
  { name: "Product manager vs SDE", body: { query: "Compare career growth of product manager vs software engineer", location: "India", experienceLevel: "junior" } },
  { name: "Invalid: query too short", body: { query: "AI" }, expect: 400 },
  { name: "Invalid: bad experienceLevel", body: { query: "Become a data scientist", experienceLevel: "wizard" }, expect: 400 },
];

for (const c of cases) {
  const started = Date.now();
  const res = await fetch(`${BASE_URL}/api/career/research`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(c.body),
  });
  const data = await res.json();
  console.log(`\n=== ${c.name} -> HTTP ${res.status} in ${Date.now() - started} ms${c.expect && c.expect !== res.status ? ` (expected ${c.expect})` : ""}`);
  console.log(JSON.stringify(data, null, 2));
}
