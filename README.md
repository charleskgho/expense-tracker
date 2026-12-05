# Expense Tracker

A single-page expense tracker: add expenses, filter by category, see a live
total for the current view. Data persists in the browser, so it runs with no
backend at all.

**Live:** https://expense-tracker-dun-three-14.vercel.app
**Next.js port:** https://github.com/charleskgho/expense-tracker-next

![Expense Tracker](./expense-tracker-screenshot.png)

## Context

Built as a deliberate exercise: learn React and TypeScript by shipping something
real rather than following tutorials. Twelve phases, roughly 15 hours, each
adding one concept — types first, then rendering, then state, forms,
immutability, derived values, persistence.

Ported to the Next.js App Router afterwards, specifically to learn where the
client/server boundary falls.

## What it does

- Add an expense with amount, category and optional note
- Delete individual expenses
- Filter by category, with the total reflecting the current view
- Persists to `localStorage` — no account, no backend
- Empty state, disabled submit on invalid input, light/dark following the OS

## Decisions and tradeoffs

**The total is derived, never stored.** I added `useState` for `total`, then
deleted it a day later: after removing an expense, the stored total silently
drifted out of sync. It's now computed with `.reduce()` over the visible list on
every render. Correct by construction beats correct by maintenance.

**Every state update creates a new array.** Adding uses `[...expenses, newExpense]`,
deleting uses `.filter()`. Early on I tried `.push()` — the array changed but
React didn't re-render, because the reference was unchanged. This was the most
useful mistake in the project; it's where immutability stopped being a rule to
memorise.

**`amount` is a `number`, not a `string`.** Input values from the DOM are always
strings, and a single `"abc"` would corrupt every sum. Conversion and validation
happen at the form boundary: empty or `NaN` is rejected before it reaches state.

**No state library.** Two pieces of state — the list and the selected filter —
drive two derived values — the visible list and the total. Context or Redux
would add ceremony without removing any problem.

**Plain CSS with custom properties, not Tailwind.** For a first project I wanted
the cascade visible rather than abstracted. It's also why the dark theme is six
variable overrides inside one `prefers-color-scheme` block.

**`localStorage` instead of a backend.** Tradeoff: zero infrastructure and
instant load, but data is per-browser, per-device, and gone if site data is
cleared. Correct for a learning project, wrong for anything real.

## What I'd change next

- **Backend and auth** — the honest cost of the `localStorage` decision. The data
  is currently trapped in one browser.
- **Edit an expense** — add and delete exist; edit is the missing verb.
- **Tests** — the derived-total and immutability rules are verified by hand only.
- **Tailwind** — skipped deliberately here; the Next.js port was meant to be
  where that gets learned.

## Tech

React 19 · TypeScript · Vite · plain CSS with custom properties · ESLint

## Run locally

```bash
npm install
npm run dev
```
