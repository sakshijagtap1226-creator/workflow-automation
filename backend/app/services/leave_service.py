from sqlalchemy.orm import Session

from app.models.leave_request import LeaveRequest
from app.schemas.leave_schema import LeaveCreate, LeaveUpdate


def create_leave_request(
    db: Session,
    leave: LeaveCreate
):
    db_leave = LeaveRequest(**leave.model_dump())

    db.add(db_leave)
    db.commit()
    db.refresh(db_leave)

    return db_leave


def get_all_leave_requests(db: Session):
    return db.query(LeaveRequest).all()


def get_leave_request_by_id(
    db: Session,
    leave_id: int
):
    return (
        db.query(LeaveRequest)
        .filter(LeaveRequest.id == leave_id)
        .first()
    )


def update_leave_request(
    db: Session,
    leave_id: int,
    leave: LeaveUpdate
):
    db_leave = (
        db.query(LeaveRequest)
        .filter(LeaveRequest.id == leave_id)
        .first()
    )

    if db_leave is None:
        return None

    update_data = leave.model_dump(exclude_unset=True)

    for key, value in update_data.items():
        setattr(db_leave, key, value)

    db.commit()
    db.refresh(db_leave)

    return db_leave


def delete_leave_request(
    db: Session,
    leave_id: int
):
    db_leave = (
        db.query(LeaveRequest)
        .filter(LeaveRequest.id == leave_id)
        .first()
    )

    if db_leave is None:
        return None

    db.delete(db_leave)
    db.commit()

    return {
        "message": "Leave request deleted successfully"
    }