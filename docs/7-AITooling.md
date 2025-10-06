# 7. AI Tooling

## Purpose
Guidance for using AI tools productively and safely.

## Tools
- GitHub Copilot / JetBrains AI / ChatGPT
- Angular AI CLI (optional scaffolds)

## Guidelines
- Treat suggestions as drafts; always review
- Keep secrets and credentials out of prompts
- Do not paste proprietary code externally
- Document generated code with comments
- Prefer reproducible CLI scaffolds over copy-paste snippets

# Generate a standalone component via CLI (reproducible)
ng g component features/items/list --standalone --flat --skip-tests=false
```
