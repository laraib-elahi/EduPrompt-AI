from functools import lru_cache
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from rag import PrivacyAgent

app = FastAPI(title="EduPrompt AI Privacy Assistant")
app.add_middleware(CORSMiddleware, allow_origins=["http://localhost:5173", "http://localhost:3000"],
                   allow_methods=["POST"], allow_headers=["Content-Type"])

class Ask(BaseModel):
    question: str = Field(min_length=2, max_length=500)
    history: list[str] = Field(default_factory=list, max_length=10)

@lru_cache
def agent():
    return PrivacyAgent()

@app.post("/api/privacy/ask")
def ask(body: Ask):
    try:
        return agent().ask(body.question, body.history)
    except Exception:
        raise HTTPException(503, "The privacy assistant is unavailable. Try again shortly.")
