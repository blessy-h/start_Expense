# Smart Expense Tracker

A frontend-only personal finance app: track income and expenses, set budgets, work toward savings goals and read reports. No backend, no paid APIs. All data lives in your browser's LocalStorage.

**Stack:** React 18, TypeScript, Vite, Tailwind CSS, Recharts, Lucide icons, React Router (HashRouter).

## Features

- **Dashboard:** balance, income, expenses and savings with change vs. last month; income vs. expenses, daily spending, category doughnut, recent transactions, rule-based insights.
- **Income / Expenses / Transactions:** add, edit, delete with confirmation; search, category, month and date-range filters; sorting; pagination.
- **Budgets:** overall and per-category monthly limits, progress bars, alerts at 80% and over 100%.
- **Savings goals:** target, saved amount, target date, progress, "add savings", edit, delete.
- **Reports:** weekly, monthly and yearly views, category spending, income vs. expenses, 12-month savings trend.
- **Settings:** INR / USD / AED, light and dark mode, CSV export and import, clear transactions.

Insights are plain calculations on your own data (highest category, savings rate, month-over-month change, budget status). No AI is used or claimed.

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
```

Other scripts: `npm run typecheck`, `npm run build`, `npm run preview`.

## Deploy to GitHub Pages

The project is already configured: `vite.config.ts` uses `base: './'` (relative asset paths) and the app uses `HashRouter`, so every page works on `https://<user>.github.io/<repo>/` with no server rewrites.

### Option A: automatic (recommended)

1. Create a GitHub repository and push this project to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Smart Expense Tracker"
   git branch -M main
   git remote add origin https://github.com/<user>/<repo>.git
   git push -u origin main
   ```
2. In the repository go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. The included workflow (`.github/workflows/deploy.yml`) builds and publishes on every push to `main`. Your site appears at `https://<user>.github.io/<repo>/` after the first run (see the **Actions** tab).

### Option B: manual, from your computer

```bash
npm run deploy     # builds, then publishes dist/ to the gh-pages branch
```
Then in **Settings → Pages** choose **Deploy from a branch → gh-pages → / (root)**.

## CSV format

Export produces: `date,type,category,amount,payment_method,description`.
Import requires a header row containing at least `date` (YYYY-MM-DD), `type` (`income` or `expense`) and `amount`. Invalid rows and rows already in your data are skipped, and a summary is shown.

## Data and privacy

Data is stored under the LocalStorage key `smart-expense-tracker:v1`, per browser and per device. Clearing site data removes it, so export a CSV backup now and then.

## Project structure

```
src/
  lib/          types, constants, date/money helpers, calculations, insights, CSV
  components/   Layout, Modal/ConfirmDialog/etc., TransactionForm, TxRow
  pages/        Dashboard, Transactions (also Income/Expenses), Budgets, Goals, Reports, Settings
  store.tsx     state + LocalStorage persistence
```
