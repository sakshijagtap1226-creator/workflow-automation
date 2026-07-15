from app.database.database import Base
from sqlalchemy import Column, Integer, String

class Ticket(Base):
    __tablename__ = "ticket"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(100))