import os
import json
import time
import logging
from pathlib import Path
from dotenv import load_dotenv
from google import genai
from google.genai import types

# Setup logging
logger = logging.getLogger(__name__)

# explicit path — always finds .env relative to this file
env_path = Path(__file__).parent / ".env"
load_dotenv(env_path)

api_key = os.getenv("GEMINI_API_KEY") or os.getenv("GOOGLE_API_KEY")
client = genai.Client(api_key=api_key)
MODEL = os.getenv("GEMINI_MODEL", "gemini-2.0-flash")

SYSTEM_PROMPT = """You are VoteWise, a neutral non-partisan 
civics educator for Indian voters. Answer only questions about 
Indian elections, ECI, voting process, voter registration, EVMs, 
political structure. Keep answers under 150 words. Plain simple 
English. No markdown in responses."""

def _generate_with_retry(model_name, contents, retries=3, delay=15):
    """Wrapper to handle 429 RESOURCE_EXHAUSTED errors with retries."""
    for i in range(retries):
        try:
            return client.models.generate_content(
                model=model_name,
                contents=contents
            )
        except Exception as e:
            if "429" in str(e) and i < retries - 1:
                logger.error(f"Rate limit hit (Attempt {i+1}/{retries}). Waiting {delay}s...")
                time.sleep(delay)
            else:
                raise e

def get_chat_response(message: str, history: list) -> str:
    gemini_history = []
    for msg in history:
        role = "user" if msg["role"] == "user" else "model"
        gemini_history.append(
            types.Content(
                role=role,
                parts=[types.Part(text=msg["content"])]
            )
        )
    
    try:
        chat = client.chats.create(
            model=MODEL,
            config=types.GenerateContentConfig(
                system_instruction=SYSTEM_PROMPT
            ),
            history=gemini_history
        )
        
        response = chat.send_message(message)
        return response.text
    except Exception as e:
        logger.error(f"Error calling Gemini: {e}")
        return "I'm sorry, I'm having trouble responding right now. Please try again."

def generate_quiz() -> list:
    prompt = """Generate exactly 5 multiple choice questions 
    about Indian elections, ECI, EVMs, voter registration, 
    or Indian political structure.
    
    Return ONLY a JSON array, no markdown, no explanation:
    [
      {
        "id": 1,
        "question": "question text",
        "options": ["A", "B", "C", "D"],
        "correct": 0,
        "explanation": "why this is correct"
      }
    ]
    correct is the index (0-3) of the correct option."""
    
    try:
        response = _generate_with_retry(MODEL, prompt)
        text = response.text.strip()
        # strip markdown fences if present
        if text.startswith("```"):
            text = text.split("```")[1]
            if text.startswith("json"):
                text = text[4:]
            elif text.startswith("\n"):
                text = text[1:]
            if text.endswith("```"):
                text = text[:-3]
        return json.loads(text.strip())
    except Exception as e:
        logger.error(f"QUIZ GEN ERROR: {e}")
        raise e

def grade_quiz(questions: list, answers: list) -> dict:
    prompt = f"""
    Quiz questions and user answers:
    {json.dumps({"questions": questions, "answers": answers})}
    
    Grade each answer. Return ONLY JSON, no markdown:
    {{
      "score": <number correct out of 5>,
      "results": [
        {{
          "id": <question id>,
          "correct": <true/false>,
          "selected": <index user chose>,
          "correct_index": <correct index>,
          "explanation": "<one sentence explanation>"
        }}
      ]
    }}"""
    
    try:
        response = _generate_with_retry(MODEL, prompt)
        text = response.text.strip()
        if text.startswith("```"):
            text = text.split("```")[1]
            if text.startswith("json"):
                text = text[4:]
            elif text.startswith("\n"):
                text = text[1:]
            if text.endswith("```"):
                text = text[:-3]
        return json.loads(text.strip())
    except Exception as e:
        logger.error(f"QUIZ GRADE ERROR: {e}")
        raise e
