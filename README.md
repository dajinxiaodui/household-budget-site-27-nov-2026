# Hearth Ledger — a household budget that adds up

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/dajinxiaodui/household-budget-site-27-nov-2026/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/dajinxiaodui/household-budget-site-27-nov-2026/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

Hearth Ledger is a household budget site for a family keeping its money straight. It opens on a dashboard — income, spending, what's left, and the savings rate — then gives the household the tools it actually uses: a budget planner, a spending record, savings goals, and a bills list. Everything works: add a purchase and the dashboard, the planner and the charts update at once; mark a bill paid and the "still to pay" list shrinks. All figures are invented demo data for the fictional Marlowe household, and everything you change is saved in your own browser (localStorage) — nothing leaves your device.

## What it does

- **Dashboard** — monthly income ($5,550.00), spending so far ($2,740.64), remaining ($2,809.36) and savings rate (50.6%), a donut chart of spending by category, a six-month spending trend, recent purchases and bills still to pay.
- **Budget planner** — planned vs. spent per category with progress bars; edit any planned amount and save the plan; add income sources.
- **Spending** — every purchase in one list, filterable by category, with a form to add purchases and delete ones.
- **Savings goals** — emergency fund, summer holiday and a new sofa, each with a progress bar; add savings to a goal or create a new one.
- **Bills** — recurring bills with due dates and paid/unpaid state; totals for settled and outstanding bills.

## How to run it

No build step, no network. Any static server works:

```sh
node serve.ts
```

Then open <http://localhost:8080>. Or serve the `app/` folder with any static HTTP server — `app/index.html` is the entry point. The site makes zero network requests: every script, stylesheet and image is a file under `app/`.

## How to hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.

Entered on [make.fun](https://make.fun/?ref=qtgxrqfw&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards
