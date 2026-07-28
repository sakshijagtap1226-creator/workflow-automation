from sqlalchemy.orm import Session
from sqlalchemy import func
from sqlalchemy.exc import SQLAlchemyError
from fastapi import HTTPException

from app.models.invoice import Invoice
from app.models.expense import Expense

from app.schemas.invoice_schema import (
    CreateInvoice,
    UpdateInvoice,
)

from app.schemas.expense_schema import (
    CreateExpense,
    UpdateExpense,
)

from app.schemas.dashboard_schema import DashboardResponse
from app.schemas.report_schema import ReportRequest

from app.utils.report_generator import (
    generate_csv,
    generate_pdf,
)

# =====================================================
# INVOICE CRUD
# =====================================================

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

    try:

        db.add(new_invoice)
        db.commit()
        db.refresh(new_invoice)

        return new_invoice

    except SQLAlchemyError:

        db.rollback()

        raise HTTPException(
            status_code=500,
            detail="Database error while creating invoice."
        )


def get_all_invoices(db: Session):

    return db.query(Invoice).all()


def get_invoice_by_id(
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

    try:

        db.commit()
        db.refresh(invoice)

        return invoice

    except SQLAlchemyError:

        db.rollback()

        raise HTTPException(
            status_code=500,
            detail="Unable to update invoice."
        )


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

    try:

        db.delete(invoice)
        db.commit()

        return {
            "message": "Invoice deleted successfully"
        }

    except SQLAlchemyError:

        db.rollback()

        raise HTTPException(
            status_code=500,
            detail="Unable to delete invoice."
        )
        # =====================================================
# EXPENSE CRUD
# =====================================================

def create_expense(
    db: Session,
    expense: CreateExpense,
):

    new_expense = Expense(
        **expense.model_dump()
    )

    try:

        db.add(new_expense)
        db.commit()
        db.refresh(new_expense)

        return new_expense

    except SQLAlchemyError:

        db.rollback()

        raise HTTPException(
            status_code=500,
            detail="Database error while creating expense."
        )


def get_all_expenses(
    db: Session,
):

    return db.query(Expense).all()


def get_expense_by_id(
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

    try:

        db.commit()
        db.refresh(expense)

        return expense

    except SQLAlchemyError:

        db.rollback()

        raise HTTPException(
            status_code=500,
            detail="Unable to update expense."
        )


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

    try:

        db.delete(expense)
        db.commit()

        return {
            "message": "Expense deleted successfully"
        }

    except SQLAlchemyError:

        db.rollback()

        raise HTTPException(
            status_code=500,
            detail="Unable to delete expense."
        )
        # =====================================================
# DASHBOARD SUMMARY
# =====================================================

def get_dashboard_summary(db: Session):

    try:

        # Total Revenue
        total_revenue = db.query(
            func.sum(Invoice.total_amount)
        ).scalar() or 0

        # Total Expenses
        total_expenses = db.query(
            func.sum(Expense.amount)
        ).scalar() or 0

        # Total Profit
        total_profit = total_revenue - total_expenses

        # Total Invoice Count
        total_invoices = db.query(
            func.count(Invoice.id)
        ).scalar() or 0

        # Paid Invoice Count
        paid_invoices = db.query(
            func.count(Invoice.id)
        ).filter(
            Invoice.status == "Paid"
        ).scalar() or 0

        # Pending Invoice Count
        pending_invoices = db.query(
            func.count(Invoice.id)
        ).filter(
            Invoice.status == "Pending"
        ).scalar() or 0

        # Expense Count
        expense_count = db.query(
            func.count(Expense.id)
        ).scalar() or 0

        # Monthly Summary
        monthly_revenue = total_revenue
        monthly_expenses = total_expenses

        return DashboardResponse(
            total_revenue=float(total_revenue),
            total_expenses=float(total_expenses),
            total_profit=float(total_profit),
            total_invoices=total_invoices,
            paid_invoices=paid_invoices,
            pending_invoices=pending_invoices,
            expense_count=expense_count,
            monthly_revenue=float(monthly_revenue),
            monthly_expenses=float(monthly_expenses),
        )

    except SQLAlchemyError:

        raise HTTPException(
            status_code=500,
            detail="Unable to load dashboard summary."
        )
        # =====================================================
# REPORT GENERATION
# =====================================================

def generate_invoice_report(
    db: Session,
    report: ReportRequest,
):

    try:

        invoices = db.query(Invoice).filter(
            Invoice.issue_date >= report.start_date,
            Invoice.issue_date <= report.end_date,
        ).all()

        if report.report_type.lower() == "csv":
            return generate_csv(
                invoices,
                "invoice_report"
            )

        elif report.report_type.lower() == "pdf":
            return generate_pdf(
                invoices,
                "invoice_report"
            )

        raise HTTPException(
            status_code=400,
            detail="Invalid report type. Use csv or pdf."
        )

    except SQLAlchemyError:

        raise HTTPException(
            status_code=500,
            detail="Unable to generate invoice report."
        )


def generate_expense_report(
    db: Session,
    report: ReportRequest,
):

    try:

        expenses = db.query(Expense).filter(
            Expense.expense_date >= report.start_date,
            Expense.expense_date <= report.end_date,
        ).all()

        if report.report_type.lower() == "csv":
            return generate_csv(
                expenses,
                "expense_report"
            )

        elif report.report_type.lower() == "pdf":
            return generate_pdf(
                expenses,
                "expense_report"
            )

        raise HTTPException(
            status_code=400,
            detail="Invalid report type. Use csv or pdf."
        )

    except SQLAlchemyError:

        raise HTTPException(
            status_code=500,
            detail="Unable to generate expense report."
        )


def generate_dashboard_report(
    db: Session,
    report: ReportRequest,
):

    try:

        dashboard = get_dashboard_summary(db)

        data = [
            {
                "total_revenue": dashboard.total_revenue,
                "total_expenses": dashboard.total_expenses,
                "total_profit": dashboard.total_profit,
                "total_invoices": dashboard.total_invoices,
                "paid_invoices": dashboard.paid_invoices,
                "pending_invoices": dashboard.pending_invoices,
                "expense_count": dashboard.expense_count,
                "monthly_revenue": dashboard.monthly_revenue,
                "monthly_expenses": dashboard.monthly_expenses,
            }
        ]

        if report.report_type.lower() == "csv":
            return generate_csv(
                data,
                "dashboard_report"
            )

        elif report.report_type.lower() == "pdf":
            return generate_pdf(
                data,
                "dashboard_report"
            )

        raise HTTPException(
            status_code=400,
            detail="Invalid report type. Use csv or pdf."
        )

    except Exception:

        raise HTTPException(
            status_code=500,
            detail="Unable to generate dashboard report."
        )
        # =====================================================
# FINANCE AI ASSISTANT
# =====================================================

import google.generativeai as genai

from app.core.config import settings
from app.prompts.finance_prompt import FINANCE_PROMPT


# Configure Gemini
genai.configure(
    api_key=settings.GEMINI_API_KEY
)

# Load Gemini Model
model = genai.GenerativeModel(
    "gemini-1.5-flash"
)


def ask_finance_ai(message: str):

    prompt = f"""
{FINANCE_PROMPT}

User Question:
{message}
"""

    try:

        response = model.generate_content(prompt)

        if response and hasattr(response, "text"):
            return response.text

        return "No response generated."

    except Exception:

        raise HTTPException(
            status_code=503,
            detail="AI service is currently unavailable."
        )