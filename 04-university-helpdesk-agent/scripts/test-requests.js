// Sends sample requests to the running server and prints status + body.
// Watch the server terminal for [tool:start]/[tool:end] lines proving the custom tool ran.
// Usage: npm start (in one terminal), then: npm run test:requests
const BASE_URL = process.env.BASE_URL || `http://localhost:${process.env.PORT || 3004}`;

const cases = [
  { name: "Course details", body: { studentName: "Priya", question: "Who teaches CS305 and when are the classes?" } },
  { name: "Prerequisites + seats", body: { question: "Can I take Machine Learning next semester? I've only completed CS101." } },
  { name: "Fees and deadline", body: { question: "How much is the hostel fee and when is it due?" } },
  { name: "Facilities", body: { question: "What are the library timings and how many books can I borrow?" } },
  { name: "Deadlines", body: { question: "When does course registration close and when are the end-semester exams?" } },
  { name: "Not in records", body: { question: "Does the university offer a PhD in Astrophysics?" } },
  { name: "Invalid: empty question", body: { question: "   " }, expect: 400 },
  { name: "Invalid: wrong type", body: { question: 42 }, expect: 400 },
];

for (const c of cases) {
  const res = await fetch(`${BASE_URL}/api/helpdesk`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(c.body),
  });
  const data = await res.json();
  console.log(`\n=== ${c.name} -> HTTP ${res.status}${c.expect && c.expect !== res.status ? ` (expected ${c.expect})` : ""}`);
  console.log(JSON.stringify(data, null, 2));
}
