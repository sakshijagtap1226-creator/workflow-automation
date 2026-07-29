from fastapi import APIRouter, Depends
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session
from app.router.auth import get_current_user
from app.database.database import get_db

from app.schemas.invoice_schema import (
    CreateInvoice,
    UpdateInvoice,
    InvoiceResponse,
)

from app.schemas.expense_schema import (
    CreateExpense,
    UpdateExpense,
    ExpenseResponse,
)

from app.schemas.dashboard_schema import DashboardResponse
from app.schemas.ai_schema import AIRequest, AIResponse
from app.schemas.report_schema import ReportRequest

from app.services.ai_service import ask_finance_ai

from app.services.finance_service import (
    create_invoice,
    get_all_invoices,
    get_invoice_by_id,
    update_invoice,
    delete_invoice,

    create_expense,
    get_all_expenses,
    get_expense_by_id,
    update_expense,
    delete_expense,

    get_dashboard_summary,

    generate_invoice_report,
    generate_expense_report,
    generate_dashboard_report,
)

router = APIRouter(
    # prefix="/finance",
    tags=["Finance"],
)

# =====================================================
# Invoice APIs
# =====================================================

@router.post("/invoices", response_model=InvoiceResponse)
def add_invoice(
    invoice: CreateInvoice,
    db: Session = Depends(get_db),
):
    return create_invoice(db, invoice)


@router.get("/invoices", response_model=list[InvoiceResponse])
def get_invoices(
    db: Session = Depends(get_db),
):
    return get_all_invoices(db)


@router.get("/invoices/{invoice_id}", response_model=InvoiceResponse)
def get_invoice(
    invoice_id: int,
    db: Session = Depends(get_db),
):
    return get_invoice_by_id(db, invoice_id)


@router.put("/invoices/{invoice_id}", response_model=InvoiceResponse)
def edit_invoice(
    invoice_id: int,
    invoice: UpdateInvoice,
    db: Session = Depends(get_db),
):
    return update_invoice(
        db,
        invoice_id,
        invoice,
    )


@router.delete("/invoices/{invoice_id}")
def remove_invoice(
    invoice_id: int,
    db: Session = Depends(get_db),
):
    return delete_invoice(db, invoice_id)


# =====================================================
# Expense APIs
# =====================================================

@router.post("/expenses", response_model=ExpenseResponse)
def add_expense(
    expense: CreateExpense,
    db: Session = Depends(get_db),
):
    return create_expense(db, expense)


@router.get("/expenses", response_model=list[ExpenseResponse])
def get_expenses(
    db: Session = Depends(get_db),
):
    return get_all_expenses(db)


@router.get("/expenses/{expense_id}", response_model=ExpenseResponse)
def get_expense(
    expense_id: int,
    db: Session = Depends(get_db),
):
    return get_expense_by_id(db, expense_id)


@router.put("/expenses/{expense_id}", response_model=ExpenseResponse)
def edit_expense(
    expense_id: int,
    expense: UpdateExpense,
    db: Session = Depends(get_db),
):
    return update_expense(
        db,
        expense_id,
        expense,
    )


@router.delete("/expenses/{expense_id}")
def remove_expense(
    expense_id: int,
    db: Session = Depends(get_db),
):
    return delete_expense(db, expense_id)


# =====================================================
# Dashboard API
# =====================================================

@router.get("/dashboard", response_model=DashboardResponse)
def dashboard_summary(
    db: Session = Depends(get_db),
    current_user: str = Depends(get_current_user),
):
    return get_dashboard_summary(db)

# =====================================================
# Invoice Report
# =====================================================

@router.post("/reports/invoices")
def invoice_report(
    report: ReportRequest,
    db: Session = Depends(get_db),
):
    filepath = generate_invoice_report(db, report)

    return FileResponse(
        path=filepath,
        filename=filepath.split("\\")[-1],
        media_type="application/octet-stream",
    )


# =====================================================
# Expense Report
# =====================================================

@router.post("/reports/expenses")
def expense_report(
    report: ReportRequest,
    db: Session = Depends(get_db),
):
    filepath = generate_expense_report(db, report)

    return FileResponse(
        path=filepath,
        filename=filepath.split("\\")[-1],
        media_type="application/octet-stream",
    )


# =====================================================
# Dashboard Report
# =====================================================

@router.post("/reports/dashboard")
def dashboard_report(
    report: ReportRequest,
    db: Session = Depends(get_db),
):
    filepath = generate_dashboard_report(db, report)

    return FileResponse(
        path=filepath,
        filename=filepath.split("\\")[-1],
        media_type="application/octet-stream",
    )


# =====================================================
# Finance AI Chat
# =====================================================

@router.post("/ai/chat", response_model=AIResponse)
def finance_ai_chat(
    request: AIRequest,
    db: Session = Depends(get_db),
):
    response = ask_finance_ai(
        db,
        request.message,
    )

    return AIResponse(
        response=response
    )