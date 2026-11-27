// Hearth Ledger — rendering, routing and interactions.
// Plain script, no libraries, no network. Views are reached by hash links:
//   #/            dashboard   #/planner     budget planner
//   #/spending    transactions #/goals       savings goals
//   #/bills       bills & recurring

let state = loadState();
let filterCat = "all";

const NAV = [
  ["#/", "Dashboard"],
  ["#/planner", "Budget planner"],
  ["#/spending", "Spending"],
  ["#/goals", "Savings goals"],
  ["#/bills", "Bills"],
];

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function route() {
  const hash = window.location.hash || "#/";
  if (hash.startsWith("#/planner")) return "planner";
  if (hash.startsWith("#/spending")) return "spending";
  if (hash.startsWith("#/goals")) return "goals";
  if (hash.startsWith("#/bills")) return "bills";
  return "dashboard";
}

// ---- charts (SVG drawn in code) ------------------------------------------
function donutChart(spent) {
  const total = Object.values(spent).reduce((a, b) => a + b, 0);
  const R = 70, C = 2 * Math.PI * R;
  let offset = 0;
  const rings = state.categories.map((c) => {
    const v = spent[c.id] || 0;
    const len = total > 0 ? (v / total) * C : 0;
    const ring = '<circle r="' + R + '" cx="100" cy="100" fill="none" stroke="' + c.color +
      '" stroke-width="34" stroke-dasharray="' + Math.max(len - 1.5, 0).toFixed(2) + " " + (C - Math.max(len - 1.5, 0)).toFixed(2) +
      '" stroke-dashoffset="' + (-offset).toFixed(2) + '" />';
    offset += len;
    return ring;
  }).join("");
  return '<svg viewBox="0 0 200 200" class="donut" role="img" aria-label="Spending by category chart">' +
    '<g transform="rotate(-90 100 100)">' + rings + "</g>" +
    '<text x="100" y="96" class="donut-total">' + money(total) + "</text>" +
    '<text x="100" y="118" class="donut-label">spent in November</text></svg>';
}

function barChart() {
  const data = state.history;
  const max = Math.max.apply(null, data.map((d) => d.spent));
  const W = 560, H = 190, base = H - 28;
  const bw = 52, gap = (W - bw * data.length) / (data.length + 1);
  let x = gap;
  const bars = data.map((d) => {
    const h = Math.round((d.spent / max) * (H - 60));
    const y = base - h;
    const last = d.month === "Nov 2026";
    const s = '<rect x="' + x.toFixed(1) + '" y="' + y + '" width="' + bw + '" height="' + h +
      '" rx="5" fill="' + (last ? "#2e7d5b" : "#9db8a6") + '" />' +
      '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (y - 6) + '" class="bar-value">' + money(d.spent) + "</text>" +
      '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (base + 18) + '" class="bar-label">' + d.month + "</text>";
    x += bw + gap;
    return s;
  }).join("");
  return '<svg viewBox="0 0 ' + W + " " + H + '" class="bars" role="img" aria-label="Monthly spending for the last six months">' + bars + "</svg>";
}

function legend(spent) {
  return state.categories.map((c) => {
    const v = spent[c.id] || 0;
    return '<li><span class="swatch" style="background:' + c.color + '"></span>' +
      esc(c.name) + ' <b>' + money(v) + "</b></li>";
  }).join("");
}

// ---- views ----------------------------------------------------------------
function viewDashboard() {
  const income = totalIncome(state);
  const spent = totalSpent(state);
  const left = cents(income - spent);
  const rate = income > 0 ? (left / income) * 100 : 0;
  const byCat = spentByCategory(state);
  const recent = state.transactions.slice().sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 6);
  const upcoming = state.bills.filter((b) => !b.paid).sort((a, b) => (a.due < b.due ? -1 : 1));
  const upcomingTotal = cents(upcoming.reduce((s, b) => s + b.amount, 0));

  return '' +
  '<section class="cards">' +
    '<div class="card"><span class="card-label">Income this month</span><strong>' + money(income) + "</strong><span class=\"card-sub\">Salary + freelance</span></div>" +
    '<div class="card"><span class="card-label">Spent so far</span><strong>' + money(spent) + "</strong><span class=\"card-sub\">20 purchases, 1–25 Nov</span></div>" +
    '<div class="card good"><span class="card-label">Still to spend</span><strong>' + money(left) + "</strong><span class=\"card-sub\">of " + money(income) + " coming in</span></div>" +
    '<div class="card good"><span class="card-label">Savings rate</span><strong>' + pct(rate) + "</strong><span class=\"card-sub\">left over after spending</span></div>" +
  "</section>" +
  '<section class="grid2">' +
    '<div class="panel"><h2>Where the money went</h2>' + donutChart(byCat) +
      '<ul class="legend">' + legend(byCat) + "</ul></div>" +
    '<div class="panel"><h2>Spending, last six months</h2>' + barChart() +
      '<p class="muted">November is the lowest month so far — ' + money(3120 - spent) +
      " less than the July peak. The household keeps the same income each month, so a lower bar means more saved.</p></div>" +
  "</section>" +
  '<section class="grid2">' +
    '<div class="panel"><h2>Recent spending</h2><ul class="txns">' +
      recent.map((t) => {
        const c = state.categories.find((x) => x.id === t.cat);
        return '<li><span class="dot" style="background:' + (c ? c.color : "#999") + '"></span>' +
          "<span><b>" + esc(t.label) + "</b><br><span class=\"muted\">" + niceDate(t.date) + " · " + esc(c ? c.name : t.cat) + "</span></span>" +
          "<span class=\"amount\">−" + money(t.amount) + "</span></li>";
      }).join("") +
      '</ul><p><a class="btn" href="#/spending">See all spending →</a></p></div>' +
    '<div class="panel"><h2>Bills still to pay</h2>' +
      (upcoming.length === 0 ? "<p>Nothing left to pay this month. Nicely done.</p>" :
        '<ul class="txns">' + upcoming.map((b) =>
          "<li><span><b>" + esc(b.label) + "</b><br><span class=\"muted\">due " + niceDate(b.due) + "</span></span>" +
          "<span class=\"amount\">" + money(b.amount) + "</span></li>").join("") + "</ul>" +
        '<p class="muted">' + money(upcomingTotal) + " still to go out before the month ends.</p>") +
      '<p><a class="btn" href="#/bills">Manage bills →</a></p></div>' +
  "</section>";
}

function viewPlanner() {
  const byCat = spentByCategory(state);
  const income = totalIncome(state);
  const spent = totalSpent(state);
  const planned = plannedTotal(state);
  const rows = state.categories.map((c) => {
    const s = byCat[c.id] || 0;
    const left = cents(c.planned - s);
    const used = c.planned > 0 ? Math.min((s / c.planned) * 100, 100) : 0;
    const over = left < 0;
    return "<tr>" +
      '<td><span class="dot" style="background:' + c.color + '"></span> ' + esc(c.name) +
      '<br><span class="muted">' + esc(c.note) + "</span></td>" +
      '<td><input type="number" min="0" step="1" value="' + c.planned + '" data-plan="' + c.id + '" aria-label="Planned amount for ' + esc(c.name) + '"></td>' +
      "<td>" + money(s) + "</td>" +
      '<td class="' + (over ? "over" : "ok") + '">' + (over ? "−" : "") + money(Math.abs(left)) + (over ? " over" : " left") + "</td>" +
      '<td><div class="meter"><div style="width:' + used.toFixed(0) + "%;background:" + c.color + '"></div></div><span class="muted">' + used.toFixed(0) + "% used</span></td>" +
      "</tr>";
  }).join("");

  return '' +
  '<section class="panel"><h2>November budget plan</h2>' +
  '<p>Set what each category may cost this month, then watch the plan against what was really spent. ' +
  "Edit a planned amount and press Save plan — the dashboard updates straight away.</p>" +
  '<table class="plan"><thead><tr><th>Category</th><th>Planned</th><th>Spent</th><th>Left</th><th>Progress</th></tr></thead><tbody>' +
  rows +
  '</tbody><tfoot><tr><td><b>Total</b></td><td><b>' + money(planned) + "</b></td><td><b>" + money(spent) +
  "</b></td><td><b>" + money(cents(planned - spent)) + " left of plan</b></td><td></td></tr></tfoot></table>" +
  '<p><button class="btn primary" id="savePlan">Save plan</button> <span id="planMsg" class="muted"></span></p></section>' +
  '<section class="panel"><h2>Income this month</h2><ul class="txns">' +
  state.income.map((i) => "<li><span><b>" + esc(i.label) + "</b><br><span class=\"muted\">" + niceDate(i.date) + "</span></span>" +
    "<span class=\"amount plus\">+" + money(i.amount) + "</span></li>").join("") +
  '</ul><p class="muted">Total income ' + money(income) + " · planned spending " + money(planned) +
  " · planned saving " + money(cents(income - planned)) + ".</p>" +
  '<form id="incomeForm" class="inline-form"><input name="label" required placeholder="Income source, e.g. Overtime pay" aria-label="Income source">' +
  '<input name="amount" type="number" min="0.01" step="0.01" required placeholder="Amount" aria-label="Amount">' +
  '<button class="btn" type="submit">Add income</button></form></section>';
}

function viewSpending() {
  const byCat = spentByCategory(state);
  const list = state.transactions.slice().sort((a, b) => (a.date < b.date ? 1 : -1))
    .filter((t) => filterCat === "all" || t.cat === filterCat);
  const shown = cents(list.reduce((s, t) => s + t.amount, 0));
  const opts = ['<option value="all">All categories</option>'].concat(
    state.categories.map((c) => '<option value="' + c.id + '"' + (filterCat === c.id ? " selected" : "") + ">" + esc(c.name) + " (" + money(byCat[c.id] || 0) + ")</option>")
  ).join("");

  return '' +
  '<section class="panel"><h2>All spending — November 2026</h2>' +
  '<p class="muted">' + state.transactions.length + " purchases · " + money(totalSpent(state)) + " in total. " +
  "Showing " + list.length + " · " + money(shown) + ".</p>" +
  '<p><label>Filter by category <select id="catFilter">' + opts + "</select></label></p>" +
  '<ul class="txns">' + list.map((t) => {
    const c = state.categories.find((x) => x.id === t.cat);
    return '<li><span class="dot" style="background:' + (c ? c.color : "#999") + '"></span>' +
      "<span><b>" + esc(t.label) + "</b><br><span class=\"muted\">" + niceDate(t.date) + " · " + esc(c ? c.name : t.cat) + "</span></span>" +
      '<span class="amount">−' + money(t.amount) + ' <button class="del" data-del="' + t.id + '" aria-label="Delete ' + esc(t.label) + '">×</button></span></li>';
  }).join("") + "</ul></section>" +
  '<section class="panel"><h2>Add a purchase</h2>' +
  '<form id="txnForm" class="inline-form">' +
  '<input name="label" required placeholder="What was it?" aria-label="Description">' +
  '<input name="amount" type="number" min="0.01" step="0.01" required placeholder="Amount" aria-label="Amount">' +
  '<select name="cat" aria-label="Category">' +
    state.categories.map((c) => '<option value="' + c.id + '">' + esc(c.name) + "</option>").join("") +
  "</select>" +
  '<input name="date" type="date" value="2026-11-26" required aria-label="Date">' +
  '<button class="btn primary" type="submit">Add purchase</button></form>' +
  '<p class="muted">New purchases appear on the dashboard and in the planner at once, and are saved in this browser.</p></section>';
}

function viewGoals() {
  const income = totalIncome(state);
  const left = cents(income - totalSpent(state));
  const cards = state.goals.map((g) => {
    const done = Math.min((g.saved / g.target) * 100, 100);
    const toGo = cents(g.target - g.saved);
    return '<article class="goal"><h3>' + esc(g.name) + "</h3><p class=\"muted\">" + esc(g.note) + "</p>" +
      '<div class="meter big"><div style="width:' + done.toFixed(1) + '%"></div></div>' +
      "<p><b>" + money(g.saved) + "</b> of " + money(g.target) + " saved · " + done.toFixed(1) + "%" +
      (toGo > 0 ? " · " + money(toGo) + " to go" : " · reached!") + "</p>" +
      '<form class="inline-form" data-goal="' + g.id + '">' +
      '<input name="amount" type="number" min="0.01" step="0.01" required placeholder="Add savings" aria-label="Amount to add to ' + esc(g.name) + '">' +
      '<button class="btn" type="submit">Add to goal</button></form></article>';
  }).join("");

  return '' +
  '<section class="panel"><h2>Savings goals</h2>' +
  '<p>' + money(left) + " is still unspent this month. Put some of it towards a goal — " +
  "every dollar saved here shows up in the goal straight away.</p><div class=\"goals\">" + cards + "</div></section>" +
  '<section class="panel"><h2>Start a new goal</h2>' +
  '<form id="goalForm" class="inline-form">' +
  '<input name="name" required placeholder="Goal name, e.g. New bike" aria-label="Goal name">' +
  '<input name="target" type="number" min="1" step="1" required placeholder="Target amount" aria-label="Target amount">' +
  '<button class="btn primary" type="submit">Create goal</button></form></section>';
}

function viewBills() {
  const paid = state.bills.filter((b) => b.paid);
  const unpaid = state.bills.filter((b) => !b.paid);
  const paidTotal = cents(paid.reduce((s, b) => s + b.amount, 0));
  const unpaidTotal = cents(unpaid.reduce((s, b) => s + b.amount, 0));
  const row = (b) => "<li><span><b>" + esc(b.label) + "</b><br><span class=\"muted\">due " + niceDate(b.due) +
    (b.paid ? " · paid" : " · not yet paid") + "</span></span>" +
    '<span class="amount">' + money(b.amount) + ' <button class="btn small" data-bill="' + b.id + '">' +
    (b.paid ? "Mark unpaid" : "Mark paid") + "</button></span></li>";

  return '' +
  '<section class="cards">' +
  '<div class="card good"><span class="card-label">Paid this month</span><strong>' + money(paidTotal) + "</strong><span class=\"card-sub\">" + paid.length + " bills settled</span></div>" +
  '<div class="card"><span class="card-label">Still to pay</span><strong>' + money(unpaidTotal) + "</strong><span class=\"card-sub\">" + unpaid.length + " bills before 30 Nov</span></div>" +
  "</section>" +
  '<section class="panel"><h2>Recurring bills — November</h2>' +
  '<ul class="txns">' + state.bills.slice().sort((a, b) => (a.due < b.due ? -1 : 1)).map(row).join("") + "</ul>" +
  '<p class="muted">Tap “Mark paid” when a bill leaves the account; the totals above update, and the dashboard’s “bills still to pay” list shrinks.</p></section>';
}

// ---- shell ----------------------------------------------------------------
function render() {
  const r = route();
  const views = { dashboard: viewDashboard, planner: viewPlanner, spending: viewSpending, goals: viewGoals, bills: viewBills };
  const titles = {
    dashboard: ["Your money at a glance", "November 2026 · " + esc(state.household)],
    planner: ["Budget planner", "Plan the month, then watch the plan hold."],
    spending: ["Spending", "Every purchase, in one place."],
    goals: ["Savings goals", "What the leftover money is for."],
    bills: ["Bills & recurring", "Never miss a due date."],
  };
  const nav = NAV.map(([href, label]) =>
    '<a href="' + href + '"' + (("#/" + (r === "dashboard" ? "" : r)) === href || (r === "dashboard" && href === "#/") ? ' class="active" aria-current="page"' : "") + ">" + label + "</a>"
  ).join("");
  document.getElementById("app").innerHTML =
    '<header><div class="brand"><span class="logo" aria-hidden="true">⌂</span><div><h1>Hearth Ledger</h1>' +
    '<p class="tagline">A household budget that adds up.</p></div></div>' +
    '<nav aria-label="Sections">' + nav + "</nav></header>" +
    '<main><h2 class="page-title">' + titles[r][0] + '</h2><p class="page-sub">' + titles[r][1] + "</p>" +
    views[r]() + "</main>" +
    '<footer><p>Hearth Ledger is a demo with invented figures for the Marlowe household. ' +
    'Everything you add is stored only in this browser (localStorage) — nothing leaves your device. ' +
    '<button class="linklike" id="resetBtn">Reset demo data</button></p></footer>';
  bind(r);
}

function bind(r) {
  const reset = document.getElementById("resetBtn");
  if (reset) reset.addEventListener("click", () => {
    if (window.confirm("Reset everything back to the November demo figures?")) {
      state = resetState();
      render();
    }
  });

  if (r === "planner") {
    document.getElementById("savePlan").addEventListener("click", () => {
      document.querySelectorAll("[data-plan]").forEach((input) => {
        const c = state.categories.find((x) => x.id === input.getAttribute("data-plan"));
        const v = Number(input.value);
        if (c && Number.isFinite(v) && v >= 0) c.planned = cents(v);
      });
      saveState(state);
      render();
      document.getElementById("planMsg").textContent = "Plan saved — new planned total " + money(plannedTotal(state)) + ".";
    });
    document.getElementById("incomeForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const f = e.target;
      state.income.push({ id: "inc-" + Date.now(), date: "2026-11-26", label: f.label.value.trim(), amount: cents(Number(f.amount.value)) });
      saveState(state);
      render();
    });
  }

  if (r === "spending") {
    document.getElementById("catFilter").addEventListener("change", (e) => {
      filterCat = e.target.value;
      render();
    });
    document.querySelectorAll("[data-del]").forEach((btn) => btn.addEventListener("click", () => {
      state.transactions = state.transactions.filter((t) => t.id !== btn.getAttribute("data-del"));
      saveState(state);
      render();
    }));
    document.getElementById("txnForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const f = e.target;
      state.transactions.push({
        id: "t" + Date.now(),
        date: f.date.value || "2026-11-26",
        label: f.label.value.trim(),
        cat: f.cat.value,
        amount: cents(Number(f.amount.value)),
      });
      saveState(state);
      render();
    });
  }

  if (r === "goals") {
    document.querySelectorAll("[data-goal]").forEach((form) => form.addEventListener("submit", (e) => {
      e.preventDefault();
      const g = state.goals.find((x) => x.id === form.getAttribute("data-goal"));
      if (g) {
        g.saved = cents(g.saved + Number(form.amount.value));
        saveState(state);
        render();
      }
    }));
    document.getElementById("goalForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const f = e.target;
      state.goals.push({ id: "g" + Date.now(), name: f.name.value.trim(), target: cents(Number(f.target.value)), saved: 0, note: "Added by the household." });
      saveState(state);
      render();
    });
  }

  if (r === "bills") {
    document.querySelectorAll("[data-bill]").forEach((btn) => btn.addEventListener("click", () => {
      const b = state.bills.find((x) => x.id === btn.getAttribute("data-bill"));
      if (b) {
        b.paid = !b.paid;
        saveState(state);
        render();
      }
    }));
  }
}

window.addEventListener("hashchange", render);
render();
