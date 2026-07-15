from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.schemas.dashboard_schema import DashboardResponse
from app.schemas.invoice_schema import (
    CreateInvoice,
    UpdateInvoice,
    InvoiceResponse,
)
from app.services.finance_service import (
    create_invoice,
    get_all_invoices,
    get_invoice_by_id,
    update_invoice,
    delete_invoice,
    get_dashboard_summary,
)

router = APIRouter(
    prefix="/finance",
    tags=["Finance"]
)


@router.post("/invoices", response_model=InvoiceResponse)
def add_invoice(
    invoice: CreateInvoice,
    db: Session = Depends(get_db),
):
    return create_invoice(db, invoice)


@router.get("/invoices")
def get_invoices(db: Session = Depends(get_db)):
    return get_all_invoices(db)


@router.get("/invoices/{invoice_id}")
def get_invoice(
    invoice_id: int,
    db: Session = Depends(get_db),
):
    return get_invoice_by_id(db, invoice_id)


@router.put("/invoices/{invoice_id}")
def edit_invoice(
    invoice_id: int,
    invoice: UpdateInvoice,
    db: Session = Depends(get_db),
):
    return update_invoice(db, invoice_id, invoice)


@router.delete("/invoices/{invoice_id}")
def remove_invoice(
    invoice_id: int,
    db: Session = Depends(get_db),
):
    return delete_invoice(db, invoice_id)


@router.get(
    "/dashboard",
    response_model=DashboardResponse
)
def dashboard_summary(
    db: Session = Depends(get_db),
):
    return get_dashboard_summary(db)