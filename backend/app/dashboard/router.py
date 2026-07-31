from fastapi import APIRouter, Depends

from sqlalchemy.orm import Session

from app.database.database import get_db

from app.dashboard.schemas import DashboardStats

from app.dashboard.service import get_dashboard_stats

from app.auth.dependencies import get_current_user

from app.models.user import User
from fastapi import APIRouter, Depends, HTTPException

from app.dashboard.schemas import (
    DashboardStats,
    CategoryStats,
    SupportWorkload,
    WorkflowAnalytics    
)

from app.dashboard.service import (
    get_dashboard_stats,
    get_category_stats,
    get_support_workload,
    get_workflow_analytics
)

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)


@router.get(
    "/stats",
    response_model=DashboardStats
)
def dashboard_stats(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    if current_user.role != "admin":
        from fastapi import HTTPException

        raise HTTPException(
            status_code=403,
            detail="Only admins can access dashboard."
        )

    return get_dashboard_stats(db)

@router.get(
    "/categories",
    response_model=list[CategoryStats]
)
def category_statistics(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    if current_user.role != "admin":
        raise HTTPException(
            status_code=403,
            detail="Only admins can access dashboard."
        )

    return get_category_stats(db)

@router.get(
    "/support-workload",
    response_model=list[SupportWorkload]
)
def support_workload(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    if current_user.role != "admin":
        raise HTTPException(
            status_code=403,
            detail="Only admins can access dashboard."
        )

    return get_support_workload(db)

@router.get(
    "/workflow",
    response_model=WorkflowAnalytics
)
def workflow_dashboard(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    if current_user.role != "admin":
        raise HTTPException(
            status_code=403,
            detail="Only admins can access dashboard."
        )

    return get_workflow_analytics(db)
