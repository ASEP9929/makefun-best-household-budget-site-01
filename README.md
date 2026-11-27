[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/ASEP9929/makefun-best-household-budget-site-01/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/ASEP9929/makefun-best-household-budget-site-01/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

# HearthLedger — The Household Budget Book

**HearthLedger** is the Marlowe household's budget book, built for the
[make.fun household budget site bounty](https://make.fun/bounty/best-household-budget-site-20261126-1457):
one static site that holds a whole household's money — what came in, what went
out, what is still owed, and what is being saved for. It runs offline in a
browser on a desktop and on a phone, with no network request and no build step.

## What it does

- **Dashboard** — November 2026 at a glance: $6,024.00 in, $3,943.05 out,
  $2,080.95 left over, a donut of spending by category, a budget meter, the
  latest activity, bills still to pay, and savings goals.
- **Transactions** — all 37 entries in the book, searchable by name and
  filterable by category, with add and delete. Every change updates the
  dashboard, the budget meter and the reports at once.
- **Budget** — a monthly limit per category with a used-bar and a status badge.
  Groceries ran $101.10 over their $720 budget; the other nine categories are
  inside their limits. Edit any number and save.
- **Bills** — eight recurring bills in due-date order, $2,464.00 in total, with
  mark-paid buttons and an add-a-bill form. Three are still unpaid in November.
- **Goals** — four savings pots (emergency fund, family holiday, washing
  machine, college fund) with progress bars; add money to any goal or start a
  new one.
- **Reports** — six months of income against spending, the five biggest
  categories, and three plain-language insights the household can act on.

## How to run it

Open `app/index.html` in desktop Chrome (or serve `app/` with any static
server and open it). Everything is saved in the browser on this device only.

## How it is built

- `app/index.html` — the shell: brand, navigation, footer.
- `app/style.css` — the whole look: warm paper, deep green, terracotta.
- `app/main.js` — the hash router (`#/`, `#/transactions`, `#/budget`,
  `#/bills`, `#/goals`, `#/reports`).
- `app/data.js` — the household's own November 2026 records and the store
  (localStorage; the seed is the book until you change it).
- `app/format.js` — money and date formatting.
- `app/charts.js` — the spending donut and the monthly bars, drawn as SVG
  and HTML with no library.
- `app/views-dashboard.js`, `app/views-transactions.js`,
  `app/views-planning.js`, `app/views-reports.js` — one file per section.

`main.ts` (Node 22, standard library only) hands the entry in: it copies
`app/` and `screenshots/` to the output directory and writes
`dossier.json` with the vendored make.fun library. Run it with
`MAKEFUN_OUTPUT_DIR=out node main.ts` and run it twice — both runs write
the same bytes.
