from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.auth.dependencies import get_current_user
from app.models.user import User
from app.schemas.ticket import TicketStatusUpdate
from app.schemas.ticket import TicketAssign
from app.ai.service import analyze_ticket
from app.support.service import (
    create_ticket,
    get_all_tickets,
    get_ticket_by_id,
    update_ticket,
    delete_ticket,
    assign_ticket,
    update_ticket_status
)
from fastapi import status

from app.schemas.ticket import (
    TicketCreate,
    TicketResponse,
    TicketUpdate
)



from typing import List

from app.support.service import create_ticket

router = APIRouter(
    prefix="/support",
    tags=["Support"]
)


@router.post(
    "/tickets",
    response_model=TicketResponse,
    status_code=201
)
def create_new_ticket(
    ticket: TicketCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    return create_ticket(
        db,
        ticket,
        current_user.id
    )

@router.get(
    "/tickets",
    response_model=List[TicketResponse]
)
def get_tickets(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    return get_all_tickets(
        db,
        current_user
    )

@router.get(
    "/tickets/{ticket_id}",
    response_model=TicketResponse
)
def get_ticket(
    ticket_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return get_ticket_by_id(
        db,
        ticket_id,
        current_user
    )

@router.patch(
    "/tickets/{ticket_id}",
    response_model=TicketResponse
)
def update_existing_ticket(
    ticket_id: int,
    ticket: TicketUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return update_ticket(
        db,
        ticket_id,
        ticket,
        current_user
    )

@router.delete(
    "/tickets/{ticket_id}",
    status_code=status.HTTP_204_NO_CONTENT
)
def delete_existing_ticket(
    ticket_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    delete_ticket(
        db,
        ticket_id,
        current_user
    )

@router.patch(
    "/tickets/{ticket_id}/assign",
    response_model=TicketResponse
)
def assign_ticket_to_support(
    ticket_id: int,
    assignment: TicketAssign,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return assign_ticket(
        db,
        ticket_id,
        assignment,
        current_user
    )

@router.patch(
    "/tickets/{ticket_id}/status",
    response_model=TicketResponse
)
def change_ticket_status(
    ticket_id: int,
    status_data: TicketStatusUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return update_ticket_status(
        db,
        ticket_id,
        status_data,
        current_user
    )

from app.ai.service import test_ai


@router.get("/ai-test")
def ai_test():
    return {
        "response": test_ai()
    }




@router.post("/ai/analyze")
def analyze(description: str):

    return analyze_ticket(description)