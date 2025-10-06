---
apply: always
---

Angular 18 zoneless (no zone.js).
Use Signals-first (signal/computed/effect).
Prefer toSignal for RxJS boundaries.
Standalone components; functional providers (provideRouter, provideHttpClient).
Angular Material for table/forms; accessibility-first (aria-labels, roles).
Keep state logic pure and testable; no side-effects in getters.
Prefer inject() over constructor DI in small utilities.
Typed models, readonly where possible. Sorting/filtering deterministic.
SCSS modules, no deep selectors.
