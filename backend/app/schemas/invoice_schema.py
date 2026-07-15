from pydantic import BaseModel, EmailStr, Field, ConfigDict
from datetime import date, datetime
from decimal import Decimal
from typing import Optional

# -----------------------------
# Create Invoice Schema
# -----------------------------
class CreateInvoice(BaseModel):
    invoice_number: str = Field(..., min_length=3, max_length=50)
    customer_name: str = Field(..., min_length=2, max_length=100)
    customer_email: EmailStr
    amount: Decimal = Field(..., gt=0)
    tax: Decimal = Field(default=0, ge=0)
    total_amount: Decimal = Field(..., gt=0)
    issue_date: date
    due_date: date
    status: str = Field(default="Draft")
    description: Optional[str] = None


# -----------------------------
# Update Invoice Schema
# -----------------------------
class UpdateInvoice(BaseModel):
    invoice_number: Optional[str] = Field(None, min_length=3, max_length=50)
    customer_name: Optional[str] = Field(None, min_length=2, max_length=100)
    customer_email: Optional[EmailStr] = None
    amount: Optional[Decimal] = Field(None, gt=0)
    tax: Optional[Decimal] = Field(None, ge=0)
    total_amount: Optional[Decimal] = Field(None, gt=0)
    issue_date: Optional[date] = None
    due_date: Optional[date] = None
    status: Optional[str] = None
    description: Optional[str] = None


# -----------------------------
# Response Schema
# -----------------------------
class InvoiceResponse(BaseModel):
    id: int
    invoice_number: str
    customer_name: str
    customer_email: EmailStr
    amount: Decimal
    tax: Decimal
    total_amount: Decimal
    issue_date: date
    due_date: date
    status: str
    description: Optional[str]
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)

