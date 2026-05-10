import os
import logging
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pathlib import Path
from dotenv import load_dotenv

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Use explicit path for consistency
load_dotenv(Path(__file__).parent / ".env")

app = FastAPI(title="VoteWise API")

# CORS configuration
origins = [
    "http://localhost:5173",
    "https://vote-wise-manas.vercel.app",
    os.getenv("FRONTEND_URL", "")
]
origins = [o for o in origins if o]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

from pydantic import BaseModel
from typing import List, Any
from election_data import ELECTION_PHASES, VOTER_REGISTRATION_STEPS, ELECTION_GLOSSARY
import gemini

class ChatRequest(BaseModel):
    message: str
    history: List[dict]

class QuizGradeRequest(BaseModel):
    questions: List[Any]
    answers: List[Any]

@app.get("/api/health")
async def get_health():
    return {"status": "ok"}

@app.get("/api/timeline")
async def get_timeline():
    return {"phases": ELECTION_PHASES}

@app.get("/api/voter-guide")
async def get_voter_guide():
    return {"steps": VOTER_REGISTRATION_STEPS}

@app.get("/api/glossary")
async def get_glossary():
    return {"glossary": ELECTION_GLOSSARY}

@app.post("/api/chat")
async def post_chat(request: ChatRequest):
    reply = gemini.get_chat_response(request.message, request.history)
    return {"reply": reply}

@app.get("/api/quiz")
def get_quiz():
    try:
        questions = gemini.generate_quiz()
        return {"questions": questions}
    except Exception as e:
        logger.error(f"Quiz generation error: {e}")
        raise HTTPException(status_code=500, detail="Failed to generate quiz")

@app.post("/api/quiz/grade")
def grade_quiz(request: QuizGradeRequest):
    try:
        result = gemini.grade_quiz(request.questions, request.answers)
        return result
    except Exception as e:
        logger.error(f"Quiz grading error: {e}")
        raise HTTPException(status_code=500, detail="Failed to grade quiz")
