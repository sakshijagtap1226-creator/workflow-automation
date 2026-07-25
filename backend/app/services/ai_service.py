import google.generativeai as genai

from app.core.config import settings

# Configure Gemini API
genai.configure(api_key=settings.GEMINI_API_KEY)

# Create model
model = genai.GenerativeModel("gemini-2.0-flash")


def ask_finance_ai(question: str):
    prompt = f"""
You are a Finance AI Assistant.

Answer only finance-related questions.

Question:
{question}
"""

    response = model.generate_content(prompt)

    return response.text