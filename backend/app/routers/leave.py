from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.schemas.leave_schema import (
    LeaveCreate,
    LeaveUpdate,
    LeaveResponse,
)
from app.services.leave_service import (
    create_leave_request,
    get_all_leave_requests,
    get_leave_request_by_id,
    update_leave_request,
    delete_leave_request,
)

router = APIRouter(
    prefix="/leave-requests",
    tags=["Leave Requests"]
)


@router.post("/", response_model=LeaveResponse)
def add_leave_request(
    leave: LeaveCreate,
    db: Session = Depends(get_db)
):
    return create_leave_request(db, leave)


@router.get("/", response_model=list[LeaveResponse])
def fetch_all_leave_requests(
    db: Session = Depends(get_db)
):
    return get_all_leave_requests(db)


@router.get("/{leave_id}", response_model=LeaveResponse)
def fetch_leave_request(
    leave_id: int,
    db: Session = Depends(get_db)
):
    leave = get_leave_request_by_id(
        db=db,
        leave_id=leave_id
    )

    if leave is None:
        raise HTTPException(
            status_code=404,
            detail="Leave request not found"
        )

    return leave


@router.put("/{leave_id}", response_model=LeaveResponse)
def edit_leave_request(
    leave_id: int,
    leave: LeaveUpdate,
    db: Session = Depends(get_db)
):
    updated_leave = update_leave_request(
        db=db,
        leave_id=leave_id,
        leave=leave,
    )

    if updated_leave is None:
        raise HTTPException(
            status_code=404,
            detail="Leave request not found"
        )

    return updated_leave


@router.delete("/{leave_id}")
def remove_leave_request(
    leave_id: int,
    db: Session = Depends(get_db)
):
    result = delete_leave_request(
        db=db,
        leave_id=leave_id,
    )

    if result is None:
        raise HTTPException(
            status_code=404,
            detail="Leave request not found"
        )

    return result