// Hearth Ledger — seed data for November 2026.
// A fictional household (the Marlowes) keeping a monthly budget.
// All figures are invented for the demo and add up exactly:
//   income  5,200.00 + 350.00 = 5,550.00
//   spending by category totals 2,740.64, so 5,550.00 - 2,740.64 = 2,809.36 left.

const SEED = {
  household: "The Marlowe Household",
  month: "November 2026",
  currency: "$",
  income: [
    { id: "inc-1", date: "2026-11-01", label: "Salary — Ana Marlowe", amount: 5200.0 },
    { id: "inc-2", date: "2026-11-18", label: "Freelance design — Ben Marlowe", amount: 350.0 },
  ],
  categories: [
    { id: "housing",    name: "Housing",      planned: 1650.0, color: "#4f7ec2", note: "Rent, repairs and home insurance" },
    { id: "groceries",  name: "Groceries",    planned: 620.0,  color: "#5aa469", note: "Weekly shop and market runs" },
    { id: "transport",  name: "Transport",    planned: 240.0,  color: "#e0a458", note: "Fuel, metro pass and parking" },
    { id: "utilities",  name: "Utilities",    planned: 310.0,  color: "#8e6fc0", note: "Electricity, water, internet, phone" },
    { id: "fun",        name: "Fun & dining", planned: 180.0,  color: "#d96a7b", note: "Cinema, meals out and streaming" },
    { id: "health",     name: "Health",       planned: 150.0,  color: "#3fa7a0", note: "Pharmacy, gym and dentist" },
    { id: "other",      name: "Everything else", planned: 120.0, color: "#9aa5b1", note: "Gifts, stationery and odd bits" },
  ],
  // November spending so far (up to 26 November). Per-category sums:
  //   housing 1,650.00 | groceries 508.75 | transport 155.40 | utilities 235.70
  //   fun 83.49 | health 63.40 | other 43.90  =>  total 2,740.64
  transactions: [
    { id: "t01", date: "2026-11-01", label: "November rent",        cat: "housing",    amount: 1650.0 },
    { id: "t02", date: "2026-11-02", label: "Metro monthly pass",   cat: "transport",  amount: 45.0 },
    { id: "t03", date: "2026-11-03", label: "Gym membership",       cat: "health",     amount: 35.0 },
    { id: "t04", date: "2026-11-03", label: "Corner market shop",   cat: "groceries",  amount: 142.3 },
    { id: "t05", date: "2026-11-04", label: "Internet bill",        cat: "utilities",  amount: 59.0 },
    { id: "t06", date: "2026-11-05", label: "Fuel — station on 5th",cat: "transport",  amount: 58.0 },
    { id: "t07", date: "2026-11-06", label: "Phone plan",           cat: "utilities",  amount: 38.0 },
    { id: "t08", date: "2026-11-07", label: "Electricity bill",     cat: "utilities",  amount: 96.2 },
    { id: "t09", date: "2026-11-08", label: "Weekly groceries",     cat: "groceries",  amount: 96.75 },
    { id: "t10", date: "2026-11-09", label: "Cinema — two tickets", cat: "fun",        amount: 24.0 },
    { id: "t11", date: "2026-11-10", label: "Streaming subscription",cat: "fun",       amount: 12.99 },
    { id: "t12", date: "2026-11-11", label: "Pharmacy",             cat: "health",     amount: 28.4 },
    { id: "t13", date: "2026-11-12", label: "Water bill",           cat: "utilities",  amount: 42.5 },
    { id: "t14", date: "2026-11-14", label: "Weekly groceries",     cat: "groceries",  amount: 118.4 },
    { id: "t15", date: "2026-11-15", label: "Dinner out — birthdays",cat: "fun",       amount: 46.5 },
    { id: "t16", date: "2026-11-17", label: "Stationery and pens",  cat: "other",      amount: 18.9 },
    { id: "t17", date: "2026-11-19", label: "Fuel — station on 19th",cat: "transport", amount: 52.4 },
    { id: "t18", date: "2026-11-20", label: "Gift for a neighbour", cat: "other",      amount: 25.0 },
    { id: "t19", date: "2026-11-21", label: "Weekly groceries",     cat: "groceries",  amount: 87.2 },
    { id: "t20", date: "2026-11-25", label: "Market top-up shop",   cat: "groceries",  amount: 64.1 },
  ],
  // Spending for the previous five months, for the trend chart.
  history: [
    { month: "Jun 2026", spent: 2980.0 },
    { month: "Jul 2026", spent: 3120.0 },
    { month: "Aug 2026", spent: 2890.0 },
    { month: "Sep 2026", spent: 3050.0 },
    { month: "Oct 2026", spent: 2875.0 },
    { month: "Nov 2026", spent: 2740.64 },
  ],
  goals: [
    { id: "g1", name: "Emergency fund",    target: 9000.0, saved: 6150.0, note: "Six months of rent, for peace of mind." },
    { id: "g2", name: "Summer holiday",    target: 2400.0, saved: 980.0,  note: "Two weeks by the coast next July." },
    { id: "g3", name: "New sofa",          target: 1200.0, saved: 450.0,  note: "The old one has given up." },
  ],
  bills: [
    { id: "b1", label: "Rent",               amount: 1650.0, due: "2026-11-01", paid: true },
    { id: "b2", label: "Gym membership",     amount: 35.0,   due: "2026-11-03", paid: true },
    { id: "b3", label: "Internet",           amount: 59.0,   due: "2026-11-04", paid: true },
    { id: "b4", label: "Phone plan",         amount: 38.0,   due: "2026-11-06", paid: true },
    { id: "b5", label: "Electricity",        amount: 96.2,   due: "2026-11-07", paid: true },
    { id: "b6", label: "Streaming",          amount: 12.99,  due: "2026-11-10", paid: true },
    { id: "b7", label: "Water",              amount: 42.5,   due: "2026-11-12", paid: true },
    { id: "b8", label: "Home insurance",     amount: 64.0,   due: "2026-11-28", paid: false },
    { id: "b9", label: "Council tax",        amount: 112.0,  due: "2026-11-30", paid: false },
  ],
};

// ---- state: load from localStorage, or seed a fresh copy -----------------
const STORE_KEY = "hearth-ledger-v1";

function loadState() {
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.transactions) && Array.isArray(parsed.categories)) return parsed;
    }
  } catch (e) { /* corrupted storage: fall through to seed */ }
  return JSON.parse(JSON.stringify(SEED));
}

function saveState(state) {
  try { window.localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* storage full or blocked */ }
}

function resetState() {
  const fresh = JSON.parse(JSON.stringify(SEED));
  saveState(fresh);
  return fresh;
}

// ---- arithmetic helpers (all money in plain numbers, rounded to cents) ---
function cents(n) { return Math.round(n * 100) / 100; }

function totalIncome(state) {
  return cents(state.income.reduce((s, i) => s + i.amount, 0));
}

function spentByCategory(state) {
  const out = {};
  for (const c of state.categories) out[c.id] = 0;
  for (const t of state.transactions) {
    if (out[t.cat] === undefined) out[t.cat] = 0;
    out[t.cat] = cents(out[t.cat] + t.amount);
  }
  return out;
}

function totalSpent(state) {
  return cents(state.transactions.reduce((s, t) => s + t.amount, 0));
}

function plannedTotal(state) {
  return cents(state.categories.reduce((s, c) => s + c.planned, 0));
}

function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function pct(n) { return (Math.round(n * 10) / 10).toFixed(1) + "%"; }

function niceDate(iso) {
  const d = new Date(iso + "T12:00:00");
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}
