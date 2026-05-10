# VoteWise — Coding Rules

## General
- No comments explaining obvious code
- No TODO left in committed code
- All env vars via .env, never hardcoded
- Fail loud: no silent catch blocks

## Python (Backend)
- Naming: snake_case everywhere
- FastAPI route functions: verb_noun (get_quiz, post_chat)
- Pydantic models for all request/response bodies
- gemini.py exports functions only, no FastAPI imports inside it
- election_data.py exports plain Python dicts/lists only
- requirements.txt pinned versions

## JavaScript/React (Frontend)
- Naming: camelCase vars, PascalCase components
- One component per file
- Pages in /pages, reusable UI in /components
- All API calls go through lib/api.js only (no fetch() inside components)
- useState for local UI state only
- No prop drilling more than 2 levels (lift state to App.jsx)
- Tailwind only — no inline styles, no CSS files

## Tailwind
- Use design tokens (defined in tailwind.config.js):
  - bg-base = #0F0F0F
  - bg-card = #1A1A1A
  - border-subtle = #2A2A2A
  - accent = #FF6B00
  - text-primary = #FFFFFF
  - text-muted = #888888

## Git (via Antigravity)
- Commit message format: type(scope): description
  - feat(chat): add message history
  - fix(quiz): handle empty response
  - chore(deps): pin fastapi version
- Never commit: .env, __pycache__, node_modules