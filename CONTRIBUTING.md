# Contributing

## Workflow
1. Create a feature branch from `main`.
2. Keep PRs small and focused.
3. Ensure `npm run lint` and `npm run test` are green.
4. Update docs in `/docs` when relevant.

## Commit Messages
Use Conventional Commits:
- `feat: ...`
- `fix: ...`
- `docs: ...`
- `chore: ...`
- `refactor: ...`

## Code Style
- Strict TypeScript, no `any`.
- Prefer signals over subscriptions.
- Co-locate feature code within `src/app/features/<feature>`.

## Tests
- Write unit tests for reducers, selectors, and effects.
- Use Angular testing utilities for components.

## Pull Requests
- Link to the related doc/task.
- Include screenshots for UI changes (put images under `docs/screenshots/`).

Thanks for contributing!
