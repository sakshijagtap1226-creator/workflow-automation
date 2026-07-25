from pydantic import BaseModel, Field, ConfigDict
from datetime import date, datetime
from decimal import Decimal
from typing import Optional
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db


# -----------------------------
# Create Expense Schema
# -----------------------------
class CreateExpense(BaseModel):
    expense_title: str = Field(..., min_length=2, max_length=100)
    category: str = Field(..., min_length=2, max_length=50)
    amount: Decimal = Field(..., gt=0)
    vendor: Optional[str] = None
    payment_method: str
    expense_date: date
    status: str = Field(default="Pending")
    description: Optional[str] = None


# -----------------------------
# Update Expense Schema
# -----------------------------
class UpdateExpense(BaseModel):
    expense_title: Optional[str] = None
    category: Optional[str] = None
    amount: Optional[Decimal] = Field(None, gt=0)
    vendor: Optional[str] = None
    payment_method: Optional[str] = None
    expense_date: Optional[date] = None
    status: Optional[str] = None
    description: Optional[str] = None


# -----------------------------
# Response Schema
# -----------------------------
class ExpenseResponse(BaseModel):
    id: int
    expense_title: str
    category: str
    amount: Decimal
    vendor: Optional[str]
    payment_method: str
    expense_date: date
    status: str
    description: Optional[str]
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)
      