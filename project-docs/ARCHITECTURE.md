# VoteWise — Architecture

## Layer Diagram
User Browser
│
▼
React Frontend (Vite)
│  fetch()
▼
FastAPI Backend (Python)
│  google-generativeai SDK
▼
Gemini 2.0 Flash API

## Module Structure
votewise/
├── backend/
│   ├── main.py           # FastAPI app, routes, CORS
│   ├── gemini.py         # all Gemini calls, system prompts
│   ├── election_data.py  # hardcoded India election content
│   └── requirements.txt
│
└── frontend/
├── src/
│   ├── App.jsx               # router, layout shell
│   ├── pages/
│   │   ├── Timeline.jsx      # stepper UI, reads election_phases[]
│   │   ├── VoterGuide.jsx    # registration steps accordion
│   │   ├── Chat.jsx          # chat UI, calls POST /api/chat
│   │   └── Quiz.jsx          # MCQ UI, calls /api/quiz + /api/quiz/grade
│   ├── components/
│   │   ├── Navbar.jsx        # tab nav
│   │   └── StepCard.jsx      # reusable step/phase card
│   └── lib/
│       └── api.js            # all fetch() calls to backend
├── index.html
├── .env                      # VITE_API_URL=http://localhost:8000
└── vite.config.js

## Data Flow

### Chat
1. User types question
2. Chat.jsx → api.js → POST /api/chat {message, history[]}
3. gemini.py injects India election system prompt + history
4. Gemini responds → streamed or single response
5. Frontend renders message

### Quiz
1. Quiz.jsx → GET /api/quiz → Gemini generates 5 MCQ JSON
2. User answers all 5
3. POST /api/quiz/grade {questions[], answers[]}
4. Gemini returns score + explanation per question
5. Results screen shown

## CORS
Backend allows: http://localhost:5173 (dev) + Vercel domain (prod)