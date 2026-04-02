from pydantic import BaseModel
from fastapi import APIRouter
from app.services.rag_service import ask_chatbot as ask_chatbot_service

router = APIRouter()


class ChatRequest(BaseModel):
    query: str


@router.post("/ask")
def ask_hr_chatbot(payload: ChatRequest):
    return ask_chatbot_service(payload.query)