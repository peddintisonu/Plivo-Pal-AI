import os
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()
try:
    genai.configure(api_key=os.getenv("GOOGLE_API_KEY"))
    model = genai.GenerativeModel("gemini-1.5-flash")
except Exception as e:
    print(f"FATAL: Could not configure Google AI. Check API Key. Error: {e}")
    model = None


def get_ai_response(user_question: str) -> str:
    if not model:
        return "Error: The AI model is not configured correctly."

    system_prompt = "Answer like you're a helpful assistant."
    full_prompt = f"{system_prompt}\n\nUser Question: {user_question}"

    try:
        response = model.generate_content(full_prompt)
        return response.text.strip()
    except Exception as e:
        print(f"Error calling Gemini API: {e}")
        return "Sorry, I couldn't process your request right now. Please try again."
