from sqlalchemy.orm import Session
from fastapi import HTTPException
from app.models.invoice import Invoice
from sqlalchemy.orm import Session

from app.models.invoice import Invoice
from app.schemas.invoice_schema import CreateInvoice


def create_invoice(db: Session, invoice: CreateInvoice):

    existing = db.query(Invoice).filter(
        Invoice.invoice_number == invoice.invoice_number
    ).first()

    if existing:
        raise HTTPException(
            status_code=400,
            detail="Invoice number already exists"
        )

    new_invoice = Invoice(
        invoice_number=invoice.invoice_number,
        customer_name=invoice.customer_name,
        customer_email=invoice.customer_email,
        amount=invoice.amount,
        tax=invoice.tax,
        total_amount=invoice.total_amount,
        issue_date=invoice.issue_date,
        due_date=invoice.due_date,
        status=invoice.status,
        description=invoice.description
    )

    db.add(new_invoice)
    db.commit()
    db.refresh(new_invoice)

    return new_invoice