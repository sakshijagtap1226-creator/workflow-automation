from pydantic import BaseModel
from datetime import date


class ReportRequest(BaseModel):
    start_date: date
    end_date: date
    report_type: str

# ==========================
# Report Response Schema
# ==========================
class ReportResponse(BaseModel):
    report_type: str

    start_date: date

    end_date: date

    report_data: dict

    message: str