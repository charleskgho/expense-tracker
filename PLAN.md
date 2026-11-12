# Expense Tracker: Vite + React + TypeScript

**Goal:** A working expense tracker you built and understand, ready to port to Next.js later.
**Time:** ~12-15 hours across 1-2 weeks.

> Rule: type every line yourself. Ask AI to explain, not to write.

## Scope guardrails — do NOT build these yet

Scope creep is the #1 reason beginners never finish.

- [ ] No backend or database — `localStorage` only
- [ ] No auth or user accounts
- [ ] No routing — one page
- [ ] No Redux/Zustand/Context — `useState` only
- [ ] No automated tests — later project
- [ ] No Tailwind yet — plain CSS now, Tailwind during the Next.js port
- [ ] No dark mode toggle, no charts, no CSV export

---

## Phase 0: Clean the scaffold (20 min)

- [x] Read `src/main.tsx` and identify what it mounts
- [x] Read `src/App.tsx` top to bottom
- [x] Delete the logo imports and starter markup; leave `<h1>Expense Tracker</h1>`
- [x] Remove now-unused CSS from `App.css` and `index.css`
- [x] Delete unused files in `src/assets/` (`hero.png`, `react.svg`, `vite.svg`)
- [x] Delete unused `public/icons.svg`
- [x] Run `npm run lint` and clear every warning
- [x] Confirm `npm run dev` shows your heading

**Done when:** blank page, your heading, zero lint warnings.

---

## Phase 1: Types first, no React (40 min)

Yes, before any UI. Types are easier to learn without React in the way.

- [x] Create `src/types.ts`
- [x] Define a `Category` union type
- [x] Define an `Expense` interface with an optional `note`
- [x] Add a hardcoded 3-item `Expense[]` array
- [x] Misspell a category on purpose -> read the error -> fix it
- [x] Omit `amount` from one item on purpose -> read the error -> fix it
- [x] Give one item a `note` and leave one without

Reference shape — type this out yourself rather than pasting:

```ts
export type Category = 'food' | 'transport' | 'bills' | 'other'

export interface Expense {
  id: string
  amount: number
  category: Category
  date: string
  note?: string
}
```

**Done when:** you can explain why leaving off `note` is fine but leaving off `amount` is an error.

---

## Phase 2: Render hardcoded data (40 min)

- [x] Import the array into `App.tsx`
- [x] Render each expense with `.map()`
- [x] Add a `key` prop
- [x] Print `{expenses.length}` somewhere

**Done when:** 3 expenses on screen, no key warnings in the console.

Note what you have *not* done: no state. Seeing data render before you manage it makes Phase 4 much easier.

---

## Phase 3: Components and props (1 hr)

- [x] Create `src/components/ExpenseItem.tsx`
- [x] Define an `ExpenseItemProps` interface
- [x] Accept the expense as a prop and render it
- [x] Replace the inline markup in `App.tsx` with `<ExpenseItem />`

**Done when:** the page looks identical, but rendering lives in its own file. You can explain what a prop *is* — just a function argument.

---

## Phase 4: State and a form (1.5 hr)

- [x] Replace the hardcoded array with `useState`
- [x] Create `src/components/ExpenseForm.tsx`
- [x] Add controlled inputs: amount, category, note
- [x] Wire `onChange` to state
- [x] Handle `onSubmit` with `preventDefault()`
- [x] Log the form state on submit

**Done when:** typing updates state, submit logs a complete object.

Core idea to sit with: **state is a snapshot.** Setting state doesn't change the value in your current function — it schedules a re-render.

---

## Phase 5: Add and delete (1.5 hr)

- [x] Generate ids with `crypto.randomUUID()`
- [x] Add with `setExpenses([...expenses, newExpense])`
- [x] Try `.push()` instead, watch nothing happen, work out why
- [x] Pass an `onDelete` callback into `ExpenseItem`
- [x] Implement delete with `.filter()`
- [x] Clear the form after a successful add

**Done when:** add and delete work, and you can explain the `push` failure. That's immutability — the single most important React idea.

---

## Phase 6: Derived total (40 min)

- [x] Compute the total with `.reduce()`
- [x] Display it

Resist adding a `total` state variable.

- [x] Add `total` state anyway, watch it drift out of sync after a delete
- [x] Delete that state and go back to computing it

**Done when:** the total is always correct and you understand *why* storing it was wrong.

---

## Phase 7: Numbers vs strings (30 min)

- [x] Store `amount` as `number`, not `string`
- [x] Convert input values with `Number()`
- [x] Reject empty or `NaN` input
- [x] Format display with `Intl.NumberFormat`

**Done when:** typing `abc` or leaving the field blank can't corrupt your list. Input values from the DOM are always strings — this trips up every beginner once.

---

## Phase 8: Filter by category (1 hr)

- [x] Add `selectedCategory` state
- [x] Derive the visible list with `.filter()`
- [x] Make the total reflect the filtered list
- [x] Add an "All" option

**Done when:** picking a category filters the list and total together. You now have 2 state values driving 2 derived values.

---

## Phase 9: Persistence (1.5 hr)

- [x] Read from `localStorage` in a lazy `useState` initializer
- [x] Write to it with `useEffect`
- [x] Remove the dependency array, observe the bug, restore it
- [x] Wrap `JSON.parse` in `try/catch`

**Done when:** refresh keeps your data, and a corrupted storage value doesn't white-screen the app.

---

## Phase 10: Empty state and polish (1 hr)

- [x] Conditionally render "No expenses yet" with `&&`
- [x] Disable submit when amount is empty
- [x] CSS so it doesn't look broken

**Done when:** the app looks intentional with zero expenses and with fifteen.

---

## Phase 11: Ship it (1 hr)

- [ ] `npm run build` and fix every error
- [ ] Push to GitHub
- [ ] Deploy to Vercel
- [ ] Open the live URL on your phone

**Done when:** a public URL works. This matters more than it sounds — shipping beats polishing.

---

## Final check (20 min)

- [ ] Close AI. In a fresh file, rebuild add + delete + total from memory
- [ ] Write 3 sentences on what was hardest
- [ ] Only then ask AI what you got wrong

---

## How to use AI at each phase

| Phase | Ask AI for | Type yourself |
| --- | --- | --- |
| 1 | "Quiz me on interfaces" | Every type definition |
| 2-3 | "Explain this error message" | All JSX |
| 4-5 | "What *category* of bug is this?" | All state logic |
| 6 | "Explain `reduce` step by step" | The implementation |
| 9 | "Explain the dependency array" | The effect |
| All | "Review my code, don't rewrite it" | Everything else |

## What gets covered

| Skill | Where |
| --- | --- |
| Types, interfaces | Phase 1 |
| Optional properties | Phase 1 |
| Components, props | Phase 3 |
| State, hooks | Phases 4, 6, 9 |
| Forms | Phase 4 |
| Routing | *Deferred — Next.js port* |

Routing is deliberately absent. A single-page app is the right scope here, and you'll learn real routing with the Next.js App Router rather than learning React Router and discarding it.
