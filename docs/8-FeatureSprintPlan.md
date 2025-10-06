# 8. Feature / Sprint Plan

## Purpose
A concrete, time-bound roadmap with deliverables, owners, and acceptance criteria.

## Timeline (10 Days)

| Day | Goals | Deliverables | Acceptance Criteria |
|-----|-------|--------------|---------------------|
| 1 | Repo audit, align scripts | Verified `npm start/lint/test/build` | All scripts run without errors |
| 2 | Feature 1 scaffold | Routes + containers + selectors-as-signals | Navigable feature with placeholder data |
| 3 | Feature 2 scaffold | List + details + shared components | Two independent features load |
| 4 | Shared Table v1 | Reusable table wrapper (static) | Table renders data with inputs/buttons |
| 5 | AG Grid integration | Replace table with AG Grid (placeholder) | Sorting, filtering, pagination enabled |
| 6 | Styling system | Bulma/Tailwind + SCSS tokens | Responsive layout with tokens applied |
| 7 | Hosting | Firebase/Vercel deployment | Public demo URL available |
| 8 | CI pipeline | GitHub Actions (lint, test, build) | Green CI passes on PR |
| 9 | UX polish | Toasts, error pages, guards | Error states visible and handled |
| 10 | Docs & demo | Finalized docs + screenshots | Docs complete; demo walkthrough ready |

## Task List (Trackable)

| ID | Task | Owner | Status | Notes |
|----|------|-------|--------|-------|
| T-001 | Create repo, branch protections | Francois | Todo | Protect main |
| T-002 | Add docs 1–13 and index | Francois | In-Progress | `_index.md` after all |
| T-003 | Align scripts in package.json | Francois | Todo | start/build/lint/test |
| T-004 | Feature 1 placeholder screens | Francois | Todo | list + details |
| T-005 | Feature 2 placeholder screens | Francois | Todo | list + details |
| T-006 | Shared table wrapper v1 | Francois | Todo | inputs, actions |
| T-007 | Install AG Grid | Francois | Todo | replace table |
| T-008 | Styling framework (Bulma/Tailwind) | Francois | Todo | tokens + utilities |
| T-009 | Firebase/Vercel deploy | Francois | Todo | demo URL |
| T-010 | GitHub Actions CI | Francois | Todo | lint, test, build |
| T-011 | Error handler + toasts | Francois | Todo | global handler |
| T-012 | 404/500 pages, guards | Francois | Todo | routing |
| T-013 | Screenshots + README badges | Francois | Todo | docs polish |

## Placeholder Creation Guidance

- Create app: `ng new ta-agrigistics --standalone --ssr=false --style=scss` (already done here)
- Add placeholder components for each feature (list + details)
- Replace static tables progressively with AG Grid
- Seed `utils/mock` with JSON for repeatable demos
- Prepare a minimal Firebase hosting config (`firebase.json`) or Vercel with `vercel.json`

## Deliverables
- Public demo URL
- Updated README and complete docs
- CI status badge
- Screenshots of key views

# Install AG Grid (placeholder integration step)
npm i ag-grid-community ag-grid-angular
```
