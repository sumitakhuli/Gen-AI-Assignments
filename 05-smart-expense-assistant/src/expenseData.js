// Starter data: one fictional user's expenses (INR) and monthly budgets.
export const CURRENCY = "INR";

export const monthlyBudgets = {
  food: 8000,
  groceries: 6000,
  transport: 3000,
  shopping: 5000,
  entertainment: 2500,
  utilities: 4000,
  health: 2000,
};

export const CATEGORIES = Object.keys(monthlyBudgets);

export const expenses = [
  // October 2026
  { id: "E001", date: "2026-10-02", category: "groceries", description: "Monthly groceries - BigBasket", amount: 3450 },
  { id: "E002", date: "2026-10-05", category: "utilities", description: "Electricity bill", amount: 1820 },
  { id: "E003", date: "2026-10-07", category: "transport", description: "Metro card recharge", amount: 1000 },
  { id: "E004", date: "2026-10-11", category: "food", description: "Dinner with friends", amount: 2200 },
  { id: "E005", date: "2026-10-15", category: "entertainment", description: "Movie tickets", amount: 900 },
  { id: "E006", date: "2026-10-19", category: "shopping", description: "Diwali clothes", amount: 6400 },
  { id: "E007", date: "2026-10-21", category: "food", description: "Swiggy orders (week)", amount: 1750 },
  { id: "E008", date: "2026-10-25", category: "utilities", description: "Internet + mobile", amount: 1199 },
  { id: "E009", date: "2026-10-28", category: "health", description: "Pharmacy", amount: 640 },
  // November 2026
  { id: "E010", date: "2026-11-01", category: "groceries", description: "Monthly groceries - BigBasket", amount: 3900 },
  { id: "E011", date: "2026-11-03", category: "transport", description: "Cab rides to office", amount: 2150 },
  { id: "E012", date: "2026-11-06", category: "utilities", description: "Electricity bill", amount: 1640 },
  { id: "E013", date: "2026-11-09", category: "food", description: "Zomato orders (week)", amount: 2600 },
  { id: "E014", date: "2026-11-12", category: "entertainment", description: "Concert tickets", amount: 3200 },
  { id: "E015", date: "2026-11-16", category: "food", description: "Team lunch", amount: 1450 },
  { id: "E016", date: "2026-11-18", category: "shopping", description: "Running shoes", amount: 4299 },
  { id: "E017", date: "2026-11-22", category: "groceries", description: "Fruits and vegetables", amount: 1280 },
  { id: "E018", date: "2026-11-25", category: "utilities", description: "Internet + mobile", amount: 1199 },
  { id: "E019", date: "2026-11-27", category: "health", description: "Doctor consultation", amount: 800 },
  { id: "E020", date: "2026-11-29", category: "food", description: "Birthday dinner", amount: 3100 },
  { id: "E021", date: "2026-11-30", category: "transport", description: "Fuel", amount: 1500 },
  // December 2026 (month in progress)
  { id: "E022", date: "2026-12-01", category: "groceries", description: "Monthly groceries - BigBasket", amount: 3650 },
  { id: "E023", date: "2026-12-02", category: "transport", description: "Metro card recharge", amount: 1000 },
  { id: "E024", date: "2026-12-03", category: "food", description: "Swiggy orders (week)", amount: 1980 },
  { id: "E025", date: "2026-12-04", category: "entertainment", description: "OTT subscriptions", amount: 1499 },
  { id: "E026", date: "2026-12-05", category: "shopping", description: "Winter jacket", amount: 3800 },
  { id: "E027", date: "2026-12-06", category: "utilities", description: "Electricity bill", amount: 1710 },
];
