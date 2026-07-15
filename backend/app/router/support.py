from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(
    prefix="/support",
    tags=["Support"]
)


class TicketRequest(BaseModel):
    title: str
    description: str


@router.get("/")
def support_home():
    return {
        "message": "Support API is working"
    }


@router.get("/tickets")
def get_tickets():
    return {
        "tickets": []
    }


@router.post("/tickets")
def create_ticket(ticket: TicketRequest):
    return {
        "message": "Ticket created successfully",
        "ticket": ticket
    }