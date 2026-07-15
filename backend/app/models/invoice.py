from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import Numeric
from sqlalchemy import Date
from sqlalchemy import DateTime
from sqlalchemy import Text
from sqlalchemy.sql import func

from app.database.database import Base


class Invoice(Base):
    __tablename__ = "invoice"

    id = Column(Integer, primary_key=True, index=True)
    invoice_number = Column(String(50), nullable=False)
    customer_name = Column(String(100), nullable=False)
    customer_email = Column(String(100))
    amount = Column(Numeric(10, 2))
    tax = Column(Numeric(10, 2))
    total_amount = Column(Numeric(10, 2))
    issue_date = Column(Date)
    due_date = Column(Date)
    status = Column(String(20))
    description = Column(Text)

    created_at = Column(
        DateTime,
        server_default=func.now()
    )

    updated_at = Column(
        DateTime,
        server_default=func.now(),
        onupdate=func.now()
    )