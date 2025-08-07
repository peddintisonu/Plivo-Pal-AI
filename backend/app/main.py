from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import os
from dotenv import load_dotenv
from .schemas import QuestionRequest, AnswerResponse
from .services import get_ai_response


load_dotenv()
app = FastAPI(title="Plivo Pal API", docs_url=None, redoc_url=None)

allowed_origins_str = os.getenv("CORS_ORIGINS", "http://localhost:5173")
origins = [origin.strip() for origin in allowed_origins_str.split(",")]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def read_root():
    return {"status": "API is running"}


@app.post("/api/ask", response_model=AnswerResponse)
async def ask_question(request: QuestionRequest):
    if not request.question or not request.question.strip():
        raise HTTPException(status_code=400, detail="Question cannot be empty.")
    try:
        ai_answer = get_ai_response(request.question)
        return AnswerResponse(answer=ai_answer)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
