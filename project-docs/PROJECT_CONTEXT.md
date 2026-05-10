# VoteWise — Project Context

## What
Full-stack civic education app. Helps Indian first-time voters understand
election process, register, and test knowledge.

## Stack
- Frontend: React + Vite 6 + Tailwind CSS (in /frontend)
- Backend: Python FastAPI (in /backend)
- AI: Gemini 2.0 Flash via Google AI Studio API key
- Deploy: Vercel (frontend) + Render free tier (backend)

## Memory (no DB)
- Election content: hardcoded in backend/election_data.py
- Gemini API key: passed from frontend env variable VITE_GEMINI_API_KEY
- No auth, no database, no sessions

## Features
1. Timeline — 6-phase India election visual stepper
2. Voter Guide — registration steps, voter ID, booth lookup info
3. Ask — Gemini chat, India elections context injected via system prompt
4. Quiz — 5 MCQ questions, Gemini grades + explains each answer

## API Endpoints
POST /api/chat        ← Gemini chat
POST /api/quiz        ← generate quiz questions
POST /api/quiz/grade  ← grade user answers
GET  /api/health      ← ping

## Ports
- Frontend dev: localhost:5173
- Backend dev:  localhost:8000

## Key Constraints
- Free tier only (Gemini free, Render free, Vercel free)
- No paid APIs, no DB, no auth
- Single Gemini API key in .env (never commit)
- Hackathon: Prompt Wars Virtual — Google Antigravity track