# VoteWise — Feature Log

Format: [DATE] TYPE | scope | description

---

## v0.2.0 — Interactive Features [2026-05-11]
[2026-05-11] feat(timeline) | 6-phase India election stepper, fetches from /api/timeline, StepCard component
[2026-05-11] feat(voter-guide) | registration steps accordion, ECI links, tips, fetches /api/voter-guide  
[2026-05-11] feat(chat) | Gemini chat with system prompt, message history, google-genai SDK
[2026-05-11] feat(quiz) | AI-generated MCQ, grading + explanations, score screen, retry
[2026-05-11] fix(gemini) | switched google-generativeai → google-genai, fixed ADC credentials error, fixed dotenv path
[2026-05-11] fix(ui) | hardcoded hex values bypass Tailwind v3 custom token resolution bug

---

## v0.1.0 — Project Scaffold [2026-05-10]
[2026-05-10] INIT | project | created folder structure, all MD docs
[2026-05-10] INIT | backend | FastAPI scaffold with CORS, health endpoint
[2026-05-10] INIT | frontend | React + Vite + Tailwind setup
[2026-05-10] INIT | data | election_data.py with India ECI content

---

## Upcoming
[ ] chore(deploy): Vercel + Render setup
[ ] feat(glossary): interactive glossary search
[ ] feat(polling-center): locate nearest center mockup