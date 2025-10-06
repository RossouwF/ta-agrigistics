# 2. Quick Start

## Purpose
This guide explains how to set up, run, and validate the TA-Agrigistics project locally using the correct Angular 20 environment. It ensures a consistent developer setup for every contributor.

## Prerequisites
| Tool | Version | Description |
|------|---------|-------------|
| Node.js | ≥ 20.x | Required for Angular 20 |
| npm | ≥ 10.x | Dependency and script management |
| Angular CLI | ^20.3.3 | For serving, building, and scaffolding |
| Git | Latest | Version control |
| IDE | VS Code or JetBrains WebStorm | ESLint, Prettier, Angular Language Service recommended |

## Setup

1) Clone the repository

    git clone https://github.com/your-username/ta-agrigistics.git
    cd ta-agrigistics

2) Install dependencies (deterministic install via lockfile)

    npm ci

3) Verify Angular CLI

    ng version

## Run the application

    npm start

Open http://localhost:4200 in your browser. The dev server rebuilds and reloads on file changes.

## Linting and formatting

    npm run lint

Notes:
- Linting: Angular-ESLint 20 ruleset
- Formatting: Prettier (Angular parser)
- Config is embedded in package.json; Husky hooks can be added later for pre-commit enforcement

## Build for production

    npm run build

Build output:

    dist/ta-agrigistics/

Preview the build locally:

    npx http-server dist/ta-agrigistics

## Testing

    npm run test

Tooling:
- Jasmine 5 (test framework)
- Karma 6 (runner)
- Angular testing utilities for shallow/integration tests

## Common issues

| Issue | Resolution |
|-------|------------|
| Port 4200 already in use | npx kill-port 4200 |
| Cache conflicts | npm cache clean --force |
| Node version mismatch | nvm use 20 |
| Type errors | Confirm tsconfig strict mode, re-run npm ci |

## Recommended workflow

1. Keep one terminal running npm start for live reload.
2. Use a second terminal for npm run lint to maintain quality while coding.
3. Commit in small, focused changes by feature.
4. Follow NgRx + Signals best practices; avoid manual subscriptions when selectors-as-signals suffice.
5. Maintain strict typing; avoid any implicit casts.

## Directory overview (after initial run)

    ta-agrigistics/
     ├─ src/
     │   ├─ app/
     │   ├─ assets/
     │   └─ styles.scss
     ├─ dist/
     ├─ docs/
     ├─ angular.json
     ├─ package.json
     └─ README.md

## Verification checklist

- App compiles successfully
- ESLint passes with no errors
- Tests run without failure
- Build generates dist/ta-agrigistics
- No zone.js (zoneless verified)

[← Back: Overview](./1-Overview.md) • [Next → Architecture](./3-Architecture.md)

# Build and preview production bundle
npm run build
npx http-server dist/ta-agrigistics
```
