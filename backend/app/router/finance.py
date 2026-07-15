from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.schemas.invoice_schema import CreateInvoice, InvoiceResponse
from app.services.finance_service import create_invoice


from app.schemas.invoice_schema import (
    CreateInvoice,
    InvoiceResponse
)


router = APIRouter()


@router.post(
    "/invoices",
    response_model=InvoiceResponse
)
def add_invoice(
    invoice: CreateInvoice,
    db: Session = Depends(get_db)
):

    return create_invoice(db, invoice)