from sqlalchemy.orm import Session
from sqlalchemy import func
from sqlalchemy import extract

from app.models.ticket import Ticket
from app.models.user import User
from app.models.workflow_log import WorkflowLog
from app.models.notification import Notification

def get_dashboard_stats(db: Session):

    total = db.query(Ticket).count()

    open_count = (
        db.query(Ticket)
        .filter(Ticket.status == "Open")
        .count()
    )

    in_progress = (
        db.query(Ticket)
        .filter(Ticket.status == "In Progress")
        .count()
    )

    resolved = (
        db.query(Ticket)
        .filter(Ticket.status == "Resolved")
        .count()
    )

    closed = (
        db.query(Ticket)
        .filter(Ticket.status == "Closed")
        .count()
    )

    critical = (
        db.query(Ticket)
        .filter(Ticket.priority == "Critical")
        .count()
    )

    return {
        "total_tickets": total,
        "open_tickets": open_count,
        "in_progress_tickets": in_progress,
        "resolved_tickets": resolved,
        "closed_tickets": closed,
        "critical_tickets": critical,
    }

def get_category_stats(db: Session):

    results = (
        db.query(
            Ticket.category,
            func.count(Ticket.id).label("count")
        )
        .group_by(Ticket.category)
        .all()
    )

    return [
        {
            "category": category,
            "count": count
        }
        for category, count in results
    ]

def get_support_workload(db: Session):

    results = (
        db.query(
            User.username,
            func.count(Ticket.id).label("assigned_tickets")
        )
        .join(
            Ticket,
            Ticket.assigned_to == User.id
        )
        .filter(User.role == "support")
        .group_by(User.id, User.username)
        .all()
    )

    return [
        {
            "support_engineer": username,
            "assigned_tickets": assigned_tickets
        }
        for username, assigned_tickets in results
    ]

def get_workflow_analytics(db: Session):

    total_events = (
        db.query(WorkflowLog)
        .count()
    )

    ai_analysis = (
        db.query(WorkflowLog)
        .filter(
            WorkflowLog.action == "AI Analysis Completed"
        )
        .count()
    )

    auto_assigned = (
        db.query(WorkflowLog)
        .filter(
            WorkflowLog.action.like(
                "Automatically Assigned%"
            )
        )
        .count()
    )

    notifications = (
        db.query(Notification)
        .count()
    )

    return {
        "total_events": total_events,
        "ai_analysis_completed": ai_analysis,
        "auto_assigned": auto_assigned,
        "notifications_sent": notifications
    }



def get_monthly_ticket_trend(db: Session):

    results = (
        db.query(
            extract("month", Ticket.created_at).label("month"),
            func.count(Ticket.id)
        )
        .group_by(
            extract("month", Ticket.created_at)
        )
        .order_by(
            extract("month", Ticket.created_at)
        )
        .all()
    )

    return [
        {
            "month": int(month),
            "tickets": count
        }
        for month, count in results
    ]