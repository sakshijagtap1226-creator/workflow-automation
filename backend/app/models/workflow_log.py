from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.sql import func

from app.database.database import Base


class WorkflowLog(Base):
    __tablename__ = "workflow_logs"

    id = Column(Integer, primary_key=True, index=True)

    ticket_id = Column(
        Integer,
        ForeignKey("tickets.id"),
        nullable=False
    )

    action = Column(
        String(100),
        nullable=False
    )

    performed_by = Column(
        String(100),
        default="SYSTEM"
    )

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )