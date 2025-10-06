# 10. Quality Setup

## Linting
- ESLint (Angular rules)
- Run: npm run lint

## Testing
- Jasmine + Karma
- Unit tests co-located with components

## Git Workflow
- Conventional commits (feat/fix/docs/chore)
- Branch: feature/<scope>-<desc>
- PR template referencing doc sections

## Automation (Planned)
- Husky pre-commit: lint + tests
- GitHub Actions: CI (lint, test, build)


## Locale and Currency

- Global `LOCALE_ID` is set to `en-ZA` in `src/main.ts`.
- Use `{{ value | currency:'ZAR':'symbol':'1.2-2':'en-ZA' }}` for consistent Rand formatting.
