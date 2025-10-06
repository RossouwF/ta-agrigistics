<a id="top"></a>
# TA-Agrigistics
[![Angular](https://img.shields.io/badge/Angular-20-red)](#)
[![Node](https://img.shields.io/badge/Node-20-green)](#)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./docs/13-License.md)

> Angular 20 • NgRx 20 • Signals • Lucide Angular • Zoneless Architecture

A lightweight technical-assessment project demonstrating a modern Angular 20 stack:
- Standalone, zoneless app using Signals instead of Zone.js
- NgRx 20 with selectors-as-signals for predictable, reactive state
- SCSS-driven design system and Lucide icon set
- Clean linting and Prettier formatting baked in

---

## Project Meta

| Key | Value |
|-----|-------|
| Name | ta-agrigistics |
| Version | 0.0.0 |
| Angular CLI | ^20.3.3 |
| Node / TypeScript | Node ≥ 20 • TS ~5.9.x |
| State Mgmt | NgRx 20 (Store / Effects / Entity / DevTools) |
| Icons | Lucide Angular ^0.544.0 |
| Lint / Format | ESLint 9 • Angular-ESLint 20 • Prettier |
| Testing | Jasmine 5 • Karma 6 |
| Rx | RxJS 7.8 with toSignal() helpers |

---

## Quick Start

1. Install dependencies  
   `npm ci`

2. Run dev server  
   `npm start` → http://localhost:4200

3. Lint & format  
   `npm run lint`

**Available scripts**

| Command | Description |
|----------|-------------|
| npm run start | Launches local dev server (ng serve) |
| npm run build | Production build (dist/ta-agrigistics) |
| npm run watch | Dev watch build (--configuration development) |
| npm run test | Runs Karma + Jasmine suite |
| npm run lint | Runs Angular-ESLint across the project |

---

## Architecture Highlights

- Zoneless bootstrapping → faster change detection via signals
- Standalone components → no NgModules required
- NgRx 20 → feature registered via provideState()
- Signals + Selectors → direct store→UI reactivity
- Typed actions, reducers, and selectors for compile-time safety

Directory snapshot:

```
src/
 ├─ app/
 │   ├─ features/
 │   ├─ shared/
 │   │   └─ components/
 │   └─ utils/
 │       ├─ helpers/
 │       ├─ mock/
 │       ├─ models/
 │       ├─ pipes/
 │       ├─ services/
 │       ├─ store/
 │       └─ utils/
 ├─ assets/
 └─ styles.scss
```

*Note:* There is no `core/` directory — utilities and services are colocated within `shared/utils/`.

---

## Actual Models in This Codebase

Source: `src/app/utils/models/`

- `IEarnings`, `ITaxOverview`, `IOverviewLine`, `IEmployee` (employee.ts)
- `IItem` (item.ts) → `{ employee: IEmployee; tasks: ITask[] }`
- `ITask`, `TTaskStatus` (task.ts)
- `INavigation` (routing.ts)

---

## Actual State in This Codebase

Feature: `item` (createFeature)

- Actions: createActionGroup with events like `Load`, `LoadSuccess`, `LoadFailure`, `Select` (plus query fields)
- Reducer: `item` feature via `createFeature({ name: 'item', reducer })`
- Selectors: `selectItemsWithDerived`, `selectSelectedItem`, plus loading/error
- Effects: `ItemEffects` using `createEffect` streams

Selectors-as-signals usage example:

```
readonly items = toSignal(this.store.select(selectItemsWithDerived));
readonly selected = toSignal(this.store.select(selectSelectedItem));
```

---

## Documentation

All project docs live in `/docs`. Start here:

- `docs/_index.md` (table of contents)
- `docs/1-Overview.md`
- `docs/2-QuickStart.md`
- `docs/3-Architecture.md`
- `docs/4-DataModels.md`
- `docs/5-StateManagement.md`
- `docs/6-UIUX.md`
- `docs/7-AITooling.md`
- `docs/8-FeatureSprintPlan.md`
- `docs/9-MockData.md`
- `docs/10-QualitySetup.md`
- `docs/11-TimeLog.md`
- `docs/12-Backlog.md`
- `docs/13-License.md`

---

## What I Would Add Next (not in this submission)

- Replace static table with AG Grid
- Introduce Bulma or Tailwind for responsive utility classes
- Firebase/Vercel hosting and CI (Actions) with badges
- Global error handler and toasts
- NgRx Entity for larger datasets
- Screenshots and README badges

---

[Back to Top](#top)


---

## Screenshots (placeholders)

| View | Path |
|------|------|
| Home | docs/screenshots/home.png |