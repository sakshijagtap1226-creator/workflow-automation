from sqlalchemy import func
from sqlalchemy.orm import Session
from fastapi import HTTPException

from app.models.invoice import Invoice
from app.models.expense import Expense

from app.schemas.invoice_schema import (
    CreateInvoice,
    UpdateInvoice,
)

from app.schemas.dashboard_schema import DashboardResponse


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
    invoice_data: UpdateInvoice,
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


def get_dashboard_summary(db: Session):
    total_revenue = db.query(
        func.sum(Invoice.amount)
    ).scalar() or 0

    total_expenses = db.query(
        func.sum(Expense.amount)
    ).scalar() or 0

    total_profit = total_revenue - total_expenses

    total_invoices = db.query(Invoice).count()

    paid_invoices = db.query(Invoice).filter(
        Invoice.status == "Paid"
    ).count()

    pending_invoices = db.query(Invoice).filter(
        Invoice.status == "Pending"
    ).count()

    return DashboardResponse(
        total_revenue=float(total_revenue),
        total_expenses=float(total_expenses),
        total_profit=float(total_profit),
        total_invoices=total_invoices,
        paid_invoices=paid_invoices,
        pending_invoices=pending_invoices,
        monthly_revenue=float(total_revenue),
        monthly_expenses=float(total_expenses),
    )