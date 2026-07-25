from pydantic import BaseModel, Field, ConfigDict


# =====================================================
# AI Request Schema
# =====================================================

class AIRequest(BaseModel):
    message: str = Field(
        ...,
        min_length=1,
        max_length=1000,
        description="User question for the AI assistant",
        examples=["What is the total revenue this month?"]
    )


# =====================================================
# AI Response Schema
# =====================================================

class AIResponse(BaseModel):
    response: str = Field(
        ...,
        description="AI-generated response",
        examples=["The total revenue for this month is ₹45,000."]
    )

    model_config = ConfigDict(
        from_attributes=True
    )