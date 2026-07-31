from sqlalchemy.orm import Session

from app.models.ticket import Ticket
from app.schemas.ticket import TicketCreate, TicketUpdate
from fastapi import HTTPException
from app.enums.ticket import TicketStatus
from app.schemas.ticket import TicketAssign
from app.enums.ticket import TicketStatus
from app.schemas.ticket import TicketStatusUpdate
from app.ai.service import analyze_ticket
from app.workflows.service import log_workflow
from app.workflows.service import auto_assign_ticket

from app.models.user import User

VALID_STATUS_TRANSITIONS = {
    "Open": ["In Progress"],
    "In Progress": ["Resolved"],
    "Resolved": ["Closed"],
    "Closed": []
}




def create_ticket(
    db: Session,
    ticket: TicketCreate,
    user_id: int
):

    ai = analyze_ticket(
        ticket.description
    )

    db_ticket = Ticket(

        title=ticket.title,

        description=ticket.description,

        category=ai["category"],

        priority=ai["priority"],

        summary=ai["summary"],

        suggested_resolution=ai["resolution"],

        created_by=user_id
    )
   
    db.add(db_ticket)
    db.commit()
    db.refresh(db_ticket)

    log_workflow(
    db,
    db_ticket.id,
     "Ticket Created"
)

    log_workflow(
     db,
    db_ticket.id,
    "AI Analysis Completed"
)

    return db_ticket
    
    

    



def get_all_tickets(
    db: Session,
    current_user: User
):
    if current_user.role in ["admin", "support"]:
        return db.query(Ticket).all()

    return (
        db.query(Ticket)
        .filter(Ticket.created_by == current_user.id)
        .all()
    )




def get_ticket_by_id(
    db: Session,
    ticket_id: int,
    current_user: User
):
    ticket = (
        db.query(Ticket)
        .filter(Ticket.id == ticket_id)
        .first()
    )

    if ticket is None:
        raise HTTPException(
            status_code=404,
            detail="Ticket not found."
        )

    # Admin and Support can view any ticket
    if current_user.role in ["admin", "support"]:
        return ticket

    # Employee can only view their own ticket
    if ticket.created_by != current_user.id:
        raise HTTPException(
            status_code=403,
            detail="You are not authorized to view this ticket."
        )

    return ticket

def update_ticket(
    db: Session,
    ticket_id: int,
    ticket_data: TicketUpdate,
    current_user: User
):
    ticket = (
        db.query(Ticket)
        .filter(Ticket.id == ticket_id)
        .first()
    )

    if ticket is None:
        raise HTTPException(
            status_code=404,
            detail="Ticket not found."
        )

    # Employee can update only their own ticket
    if (
        current_user.role not in ["admin", "support"]
        and ticket.created_by != current_user.id
    ):
        raise HTTPException(
            status_code=403,
            detail="You are not authorized to update this ticket."
        )

    update_data = ticket_data.model_dump(exclude_unset=True)

    for key, value in update_data.items():
        setattr(ticket, key, value)

    db.commit()
    db.refresh(ticket)

    return ticket




def delete_ticket(
    db: Session,
    ticket_id: int,
    current_user: User
):
    ticket = (
        db.query(Ticket)
        .filter(Ticket.id == ticket_id)
        .first()
    )

    if ticket is None:
        raise HTTPException(
            status_code=404,
            detail="Ticket not found."
        )

    # Employee restrictions
    if current_user.role not in ["admin", "support"]:

        if ticket.created_by != current_user.id:
            raise HTTPException(
                status_code=403,
                detail="You are not authorized to delete this ticket."
            )

        if ticket.status != TicketStatus.OPEN.value:
            raise HTTPException(
                status_code=400,
                detail="Only open tickets can be deleted."
            )

    db.delete(ticket)
    db.commit()

def assign_ticket(
    db: Session,
    ticket_id: int,
    assignment: TicketAssign,
    current_user: User
):
    # Only Admin and Support can assign
    if current_user.role not in ["admin", "support"]:
        raise HTTPException(
            status_code=403,
            detail="Only Admin and Support can assign tickets."
        )

    ticket = (
        db.query(Ticket)
        .filter(Ticket.id == ticket_id)
        .first()
    )

    if ticket is None:
        raise HTTPException(
            status_code=404,
            detail="Ticket not found."
        )

    support_user = (
        db.query(User)
        .filter(User.id == assignment.assigned_to)
        .first()
    )

    if support_user is None:
        raise HTTPException(
            status_code=404,
            detail="Assigned user not found."
        )

    if support_user.role != "support":
        raise HTTPException(
            status_code=400,
            detail="Ticket can only be assigned to a support user."
        )

    ticket.assigned_to = support_user.id
    ticket.status = TicketStatus.IN_PROGRESS.value

    db.commit()
    db.refresh(ticket)

    return ticket




def update_ticket_status(
    db: Session,
    ticket_id: int,
    status_data: TicketStatusUpdate,
    current_user: User
):
    if current_user.role not in ["admin", "support"]:
        raise HTTPException(
            status_code=403,
            detail="Only Admin and Support can change ticket status."
        )

    ticket = (
        db.query(Ticket)
        .filter(Ticket.id == ticket_id)
        .first()
    )

    if ticket is None:
        raise HTTPException(
            status_code=404,
            detail="Ticket not found."
        )

    current_status = ticket.status
    new_status = status_data.status.value

    allowed = VALID_STATUS_TRANSITIONS[current_status]

    if new_status not in allowed:
        raise HTTPException(
            status_code=400,
            detail=f"Cannot change status from '{current_status}' to '{new_status}'."
        )

    ticket.status = new_status

    db.commit()
    db.refresh(ticket)

    return ticket
