from sqlalchemy.orm import Session
from fastapi import HTTPException

from app.models.invoice import Invoice
from app.schemas.invoice_schema import (
    CreateInvoice,
    UpdateInvoice,
)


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
        description=invoice.description,
    )

    db.add(new_invoice)
    db.commit()
    db.refresh(new_invoice)

    return new_invoice


def get_all_invoices(db: Session):
    return db.query(Invoice).all()


def get_invoice_by_id(db: Session, invoice_id: int):
    invoice = db.query(Invoice).filter(
        Invoice.id == invoice_id
    ).first()

    if not invoice:
        raise HTTPException(
            status_code=404,
            detail="Invoice not found"
        )

    return invoice


def update_invoice(
    db: Session,
    invoice_id: int,
    invoice_data: UpdateInvoice
):
    invoice = db.query(Invoice).filter(
        Invoice.id == invoice_id
    ).first()

    if not invoice:
        raise HTTPException(
            status_code=404,
            detail="Invoice not found"
        )

    for key, value in invoice_data.model_dump(exclude_unset=True).items():
        setattr(invoice, key, value)

    db.commit()
    db.refresh(invoice)

    return invoice


def delete_invoice(db: Session, invoice_id: int):
    invoice = db.query(Invoice).filter(
        Invoice.id == invoice_id
    ).first()

    if not invoice:
        raise HTTPException(
            status_code=404,
            detail="Invoice not found"
        )

    db.delete(invoice)
    db.commit()

    return {"message": "Invoice deleted successfully"}