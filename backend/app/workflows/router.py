from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.workflow_log import WorkflowLog
from app.schemas.workflow import WorkflowLogResponse

router = APIRouter(
    prefix="/workflow",
    tags=["Workflow"]
)


@router.get(
    "/logs",
    response_model=list[WorkflowLogResponse]
)
def get_logs(
    db: Session = Depends(get_db)
):
    return db.query(WorkflowLog).all()