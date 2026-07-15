from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import Numeric
from sqlalchemy import Date
from sqlalchemy import DateTime
from sqlalchemy import Text

from app.database.database import Base


class Expense(Base):
    __tablename__ = "expense"

    id = Column(Integer, primary_key=True, index=True)
    expense_name = Column(String(100), nullable=False)
    category = Column(String(50), nullable=False)
    amount = Column(Numeric(10, 2), nullable=False)
    expense_date = Column(Date)
    payment_method = Column(String(50))
    description = Column(Text)
    created_at = Column(DateTime)
    updated_at = Column(DateTime)