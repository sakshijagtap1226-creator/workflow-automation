from pydantic import BaseModel


class DashboardResponse(BaseModel):
    total_revenue: float
    total_expenses: float
    total_profit: float
    total_invoices: int
    paid_invoices: int
    pending_invoices: int
    expense_count: int
    monthly_revenue: float
    monthly_expenses: float