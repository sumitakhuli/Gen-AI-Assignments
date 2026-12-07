import { z } from "zod";
import { loggedTool } from "./agentUtils.js";
import { CATEGORIES, CURRENCY, expenses, monthlyBudgets } from "./expenseData.js";

// All arithmetic happens here in code, never in the LLM, so totals are exact.
const round2 = (n) => Math.round(n * 100) / 100;
const sum = (items) => round2(items.reduce((t, e) => t + e.amount, 0));
const inMonth = (month) => (e) => !month || e.date.startsWith(month);

const monthSchema = z.string();
// Validated in code (not in the tool schema) because Gemini supports only a subset of JSON Schema.
function assertMonth(month, required = false) {
  if (month == null && !required) return;
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month ?? "")) throw new Error(`month must be in YYYY-MM format, got '${month}'`);
}

// ---------- Pure functions (exported for testing) ----------

export function getExpenses({ month, category, minAmount }) {
  assertMonth(month);
  const items = expenses.filter(
    (e) => inMonth(month)(e) && (!category || e.category === category) && (minAmount == null || e.amount >= minAmount)
  );
  return { currency: CURRENCY, filters: { month, category, minAmount }, count: items.length, total: sum(items), expenses: items };
}

export function getSpendingSummary({ month }) {
  assertMonth(month);
  const items = expenses.filter(inMonth(month));
  const byCategory = Object.fromEntries(
    CATEGORIES.map((c) => [c, sum(items.filter((e) => e.category === c))]).filter(([, v]) => v > 0)
  );
  const top = Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0];
  return {
    currency: CURRENCY,
    month: month ?? "all months",
    total: sum(items),
    transactionCount: items.length,
    byCategory,
    topCategory: top ? { category: top[0], amount: top[1] } : null,
  };
}

export function checkBudget({ month, category }) {
  assertMonth(month, true);
  const categories = category ? [category] : CATEGORIES;
  const rows = categories.map((c) => {
    const budget = monthlyBudgets[c];
    const spent = sum(expenses.filter((e) => e.date.startsWith(month) && e.category === c));
    const percentUsed = round2((spent / budget) * 100);
    const status = spent > budget ? "over_budget" : percentUsed >= 80 ? "near_limit" : "within_budget";
    return { category: c, budget, spent, remaining: round2(budget - spent), percentUsed, status };
  });
  const totalBudget = rows.reduce((t, r) => t + r.budget, 0);
  const totalSpent = round2(rows.reduce((t, r) => t + r.spent, 0));
  return { currency: CURRENCY, month, totalBudget, totalSpent, totalRemaining: round2(totalBudget - totalSpent), categories: rows };
}

export function calculate({ operation, a, b }) {
  const ops = {
    add: () => a + b,
    subtract: () => a - b,
    multiply: () => a * b,
    divide: () => {
      if (b === 0) throw new Error("division by zero");
      return a / b;
    },
    percent_of: () => {
      if (b === 0) throw new Error("division by zero");
      return (a / b) * 100;
    },
    percent_change: () => {
      if (a === 0) throw new Error("cannot compute percent change from zero");
      return ((b - a) / a) * 100;
    },
  };
  return { operation, a, b, result: round2(ops[operation]()) };
}

// ---------- LangChain tools ----------

export const expenseTools = [
  loggedTool(getExpenses, {
    name: "get_expenses",
    description: "List individual expense transactions, optionally filtered by month (YYYY-MM), category and minimum amount. Returns the matching items, count and exact total.",
    schema: z.object({
      month: monthSchema.optional().describe("Month in YYYY-MM format, e.g. 2026-11"),
      category: z.enum(CATEGORIES).optional().describe("Expense category"),
      minAmount: z.number().nonnegative().optional().describe("Only expenses at or above this amount"),
    }),
  }),
  loggedTool(getSpendingSummary, {
    name: "get_spending_summary",
    description: "Get total spending broken down by category for a month (or all months if omitted), plus the top spending category.",
    schema: z.object({ month: monthSchema.optional().describe("Month in YYYY-MM format") }),
  }),
  loggedTool(checkBudget, {
    name: "check_budget",
    description: "Compare spending against the monthly budget for one category or all categories in a given month. Returns budget, spent, remaining, percent used and status (within_budget, near_limit, over_budget).",
    schema: z.object({
      month: monthSchema.describe("Month in YYYY-MM format"),
      category: z.enum(CATEGORIES).optional().describe("Omit to check every category"),
    }),
  }),
  loggedTool(calculate, {
    name: "calculate",
    description: "Exact arithmetic on two numbers. Operations: add, subtract, multiply, divide, percent_of (a as a percentage of b), percent_change (change from a to b, in %). Use this instead of doing math yourself.",
    schema: z.object({
      operation: z.enum(["add", "subtract", "multiply", "divide", "percent_of", "percent_change"]),
      a: z.number(),
      b: z.number(),
    }),
  }),
];
