from datetime import date, datetime
from typing import Optional

from pydantic import BaseModel, ConfigDict


class LeaveBase(BaseModel):
    employee_id: int
    leave_type: str
    start_date: date
    end_date: date
    reason: str
    status: str = "Pending"


class LeaveCreate(LeaveBase):
    pass


class LeaveUpdate(BaseModel):
    employee_id: Optional[int] = None
    leave_type: Optional[str] = None
    start_date: Optional[date] = None
    end_date: Optional[date] = None
    reason: Optional[str] = None
    status: Optional[str] = None


class LeaveResponse(LeaveBase):
    id: int
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)