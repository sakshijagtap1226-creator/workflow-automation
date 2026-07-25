from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import Numeric
from sqlalchemy import Date
from sqlalchemy import DateTime
from sqlalchemy import Text
from sqlalchemy.sql import func

from app.database.database import Base


class Expense(Base):
    __tablename__ = "expense"

    id = Column(Integer, primary_key=True, index=True)

    expense_title = Column(String(100), nullable=False)

    category = Column(String(50), nullable=False)

    amount = Column(Numeric(10, 2), nullable=False)

    vendor = Column(String(100))

    payment_method = Column(String(50))

    expense_date = Column(Date)

    status = Column(String(20), default="Pending")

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