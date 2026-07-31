from pydantic import BaseModel


class DashboardStats(BaseModel):
    total_tickets: int
    open_tickets: int
    in_progress_tickets: int
    resolved_tickets: int
    closed_tickets: int
    critical_tickets: int

class CategoryStats(BaseModel):
    category: str
    count: int

class SupportWorkload(BaseModel):
    support_engineer: str
    assigned_tickets: int

class WorkflowAnalytics(BaseModel):
    total_events: int
    ai_analysis_completed: int
    auto_assigned: int
    notifications_sent: int