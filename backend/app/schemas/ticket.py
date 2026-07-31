from datetime import datetime
from pydantic import BaseModel
from app.enums.ticket import (
    TicketCategory,
    TicketPriority,
    TicketStatus
)
from app.enums.ticket import TicketStatus

# -------------------------
# Base Schema
# -------------------------
class TicketBase(BaseModel):
    title: str
    description: str



# -------------------------
# Create Ticket
# -------------------------
class TicketCreate(TicketBase):
    pass


# -------------------------
# Update Ticket
# -------------------------
class TicketUpdate(BaseModel):
    title: str | None = None
    description: str | None = None
    category: TicketCategory | None = None
    priority: TicketPriority | None = None
    status: TicketStatus | None = None
    assigned_to: int | None = None

# -------------------------
# Response Schema
# -------------------------
class TicketResponse(BaseModel):

    id: int

    title: str

    description: str

    category: TicketCategory

    priority: TicketPriority

    summary: str | None

    suggested_resolution: str | None

    status: TicketStatus

    created_by: int

    assigned_to: int | None

    created_at: datetime

    updated_at: datetime

    class Config:
        from_attributes = True

class TicketAssign(BaseModel):
    assigned_to: int

class TicketStatusUpdate(BaseModel):
    status: TicketStatus