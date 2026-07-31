from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey
from sqlalchemy.sql import func

from app.database.database import Base
from app.enums.ticket import (
    TicketCategory,
    TicketPriority,
    TicketStatus,
)


class Ticket(Base):
    __tablename__ = "tickets"

    id = Column(Integer, primary_key=True, index=True)

    title = Column(String(200), nullable=False)

    description = Column(Text, nullable=False)

    category = Column(
    String(50),
    default=TicketCategory.OTHER.value
)

    priority = Column(
    String(20),
    default=TicketPriority.MEDIUM.value
)

    status = Column(
    String(30),
    default=TicketStatus.OPEN.value
)


    created_by = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=False
    )

    assigned_to = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=True
    )

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )

    updated_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now()
    )

    summary = Column(
    Text,
    nullable=True
)

suggested_resolution = Column(
    Text,
    nullable=True
)