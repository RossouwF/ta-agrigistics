# 3. Architecture

## Purpose
This document outlines the internal architecture of TA-Agrigistics, focusing on modular design, NgRx integration, signals-based reactivity, and the reasoning behind the absence of a traditional core module.

## High-Level Principles
TA-Agrigistics follows a feature-first, standalone, and zoneless Angular 20 architecture. It is designed for:
- Clear feature isolation
- Predictable state management
- High testability
- Minimal boilerplate
- Full adoption of Angular’s modern APIs

## Structure Overview
The application is structured around the following directory hierarchy:

    src/
     ├─ app/
     │   ├─ features/
     │   │   ├─ feature-1/
     │   │   ├─ feature-2/
     │   │   ├─ feature-3/
     │   │   ├─ feature-4/
     │   │   └─ feature-5/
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

## Directory Roles

| Directory | Description |
|------------|-------------|
| features/ | Each subfolder represents a self-contained domain area. Every feature includes its own routes, components, and optionally its own NgRx state slice. |
| shared/ | Houses global UI components and common building blocks (tables, buttons, inputs). |
| utils/ | Contains reusable logic, data models, mock data, pipes, services, and the global NgRx store. |
| assets/ | Holds static resources such as logos, JSON mocks, and images. |
| styles.scss | Centralized global theme and SCSS variables. |

## Standalone Components
All components are standalone (no NgModules).

    @Component({
      standalone: true,
      selector: 'app-employee-card',
      templateUrl: './employee-card.html',
      imports: [CommonModule, LucideAngularModule],
    })
    export class EmployeeCardComponent {}

## Zoneless Design
This application runs without zone.js, replacing automatic change detection with Angular Signals.

    readonly workers = toSignal(this.store.select(selectAllWorkers));

## NgRx State Management
NgRx 20 is integrated via Angular’s modern provider APIs.

    import { provideStore, provideState } from '@ngrx/store';
    import { payrollFeatureKey, payrollReducer } from './app/utils/store/payroll.reducer';

    export const appConfig = {
      providers: [
        provideStore(),
        provideState({ name: payrollFeatureKey, reducer: payrollReducer }),
      ],
    };

Selectors are transformed into signals for real-time UI reactivity.

    utils/store/
     ├─ payroll.actions.ts
     ├─ payroll.reducer.ts
     ├─ payroll.selectors.ts
     └─ payroll.effects.ts

## Styling System
- Primary stylesheet: src/styles.scss
- Scoped SCSS per component for local styling
- SCSS variables for consistent theming
- Potential to introduce a future design framework (Bulma or Tailwind)

## Design Principles
1. Feature Isolation — Each feature is a self-contained domain.
2. No Core Overhead — Shared logic resides in utils/, avoiding tight coupling.
3. Reactive by Design — All data flows are unidirectional, store-driven, and signal-based.
4. Minimal Boilerplate — Uses Angular’s latest syntax and APIs.
5. Scalable Foundation — Can easily integrate Firebase, CI/CD, or REST backends later.

## Scalability Roadmap

| Area | Current | Future Direction |
|------|----------|------------------|
| UI Tables | Static HTML | Replace with AG Grid |
| CSS Framework | Custom SCSS | Integrate Bulma or Tailwind |
| Hosting | Local | Firebase / Vercel deployment |
| CI/CD | Manual | Add GitHub Actions or CircleCI |
| State | Root + Payroll | Expand with Entity and Effects |

[← Back: Quick Start](./2-QuickStart.md) • [Next → Data Models](./4-DataModels.md)
