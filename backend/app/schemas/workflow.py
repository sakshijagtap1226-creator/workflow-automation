from datetime import datetime
from pydantic import BaseModel


class WorkflowLogResponse(BaseModel):
    id: int
    ticket_id: int
    action: str
    performed_by: str
    created_at: datetime

    class Config:
        from_attributes = True