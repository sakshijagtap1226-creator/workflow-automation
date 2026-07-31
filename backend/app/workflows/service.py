from sqlalchemy.orm import Session

from app.models.workflow_log import WorkflowLog
from app.notification.service import create_notification
from app.email.service import send_ticket_assignment_email

def log_workflow(
    db: Session,
    ticket_id: int,
    action: str,
    performed_by: str = "SYSTEM"
):

    log = WorkflowLog(
        ticket_id=ticket_id,
        action=action,
        performed_by=performed_by
    )

    db.add(log)

    db.commit()

    db.refresh(log)

    return log

from app.models.ticket import Ticket
from app.models.user import User
from app.enums.ticket import TicketStatus


def auto_assign_ticket(
    db: Session,
    ticket: Ticket
):
    """
    Automatically assign Critical tickets
    to a support engineer.
    """

    if ticket.priority != "Critical":
        return ticket

    support_engineer = (
        db.query(User)
        .filter(User.role == "support")
        .order_by(User.id)
        .first()
    )

    if support_engineer is None:

        log_workflow(
            db,
            ticket.id,
            "No Support Engineer Available"
        )

        return ticket

    ticket.assigned_to = support_engineer.id
    ticket.status = TicketStatus.IN_PROGRESS.value

    create_notification(
        db=db,
        user_id=support_engineer.id,
        ticket_id=ticket.id,
        message=f"You have been assigned Ticket #{ticket.id}"
    )

    import asyncio

    asyncio.create_task(
        send_ticket_assignment_email(
            support_engineer.email,
            ticket.id
        )
    )

    db.commit()
    db.refresh(ticket)

    log_workflow(
        db,
        ticket.id,
        f"Automatically Assigned to {support_engineer.username}"
    )

    log_workflow(
        db,
        ticket.id,
        "Status Changed to In Progress"
    )

    return ticket