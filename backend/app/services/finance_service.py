from sqlalchemy.orm import Session
from sqlalchemy import func
from fastapi import HTTPException

from app.models.invoice import Invoice
from app.models.expense import Expense

from app.schemas.invoice_schema import CreateInvoice, UpdateInvoice
from app.schemas.expense_schema import CreateExpense, UpdateExpense
from app.schemas.dashboard_schema import DashboardResponse


# ===========================
# Invoice CRUD
# ===========================

def create_invoice(db: Session, invoice: CreateInvoice):

    existing = db.query(Invoice).filter(
        Invoice.invoice_number == invoice.invoice_number
    ).first()

    if existing:
        raise HTTPException(
            status_code=400,
            detail="Invoice number already exists"
        )

    new_invoice = Invoice(**invoice.model_dump())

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

    for key, value in invoice_data.model_dump(
        exclude_unset=True
    ).items():
        setattr(invoice, key, value)

    db.commit()
    db.refresh(invoice)

    return invoice


def delete_invoice(
    db: Session,
    invoice_id: int,
):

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


# ===========================
# Expense CRUD
# ===========================

def create_expense(db: Session, expense: CreateExpense):

    new_expense = Expense(**expense.model_dump())

    db.add(new_expense)
    db.commit()
    db.refresh(new_expense)

    return new_expense


def get_all_expenses(db: Session):
    return db.query(Expense).all()


def get_expense_by_id(db: Session, expense_id: int):

    expense = db.query(Expense).filter(
        Expense.id == expense_id
    ).first()

    if not expense:
        raise HTTPException(
            status_code=404,
            detail="Expense not found"
        )

    return expense


def update_expense(
    db: Session,
    expense_id: int,
    expense_data: UpdateExpense,
):

    expense = db.query(Expense).filter(
        Expense.id == expense_id
    ).first()

    if not expense:
        raise HTTPException(
            status_code=404,
            detail="Expense not found"
        )

    for key, value in expense_data.model_dump(
        exclude_unset=True
    ).items():
        setattr(expense, key, value)

    db.commit()
    db.refresh(expense)

    return expense


def delete_expense(
    db: Session,
    expense_id: int,
):

    expense = db.query(Expense).filter(
        Expense.id == expense_id
    ).first()

    if not expense:
        raise HTTPException(
            status_code=404,
            detail="Expense not found"
        )

    db.delete(expense)
    db.commit()

    return {"message": "Expense deleted successfully"}


# ===========================
# Dashboard
# ===========================

def get_dashboard_summary(db: Session):

    total_revenue = db.query(
        func.sum(Invoice.total_amount)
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

    expense_count = db.query(Expense).count()

    return DashboardResponse(
        total_revenue=float(total_revenue),
        total_expenses=float(total_expenses),
        total_profit=float(total_profit),
        total_invoices=total_invoices,
        paid_invoices=paid_invoices,
        pending_invoices=pending_invoices,
        expense_count=expense_count,
        monthly_revenue=float(total_revenue),
        monthly_expenses=float(total_expenses),
    )