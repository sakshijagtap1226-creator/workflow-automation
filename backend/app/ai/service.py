import json

from app.ai.gemini import model
from app.ai.prompts import TICKET_ANALYSIS_PROMPT


def test_ai():
    """Run a minimal Gemini request used by the AI health-check endpoint."""
    response = model.generate_content("Reply with a short greeting.")
    return response.text.strip()


def analyze_ticket(description: str):

    prompt = TICKET_ANALYSIS_PROMPT.format(
        ticket=description
    )

    response = model.generate_content(prompt)

    cleaned = response.text.strip()

    cleaned = (
        cleaned
        .replace("```json", "")
        .replace("```", "")
    )

    try:

        result = json.loads(cleaned)

        return result

    except json.JSONDecodeError:

        return {
            "category": "Other",
            "priority": "Medium",
            "summary": description[:120],
            "resolution": "No suggestion available."
        }