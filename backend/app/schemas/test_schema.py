from app.schemas.invoice_schema import CreateInvoice
from datetime import date

invoice = CreateInvoice(
    invoice_number="INV001",
    customer_name="ABC Pvt Ltd",
    customer_email="abc@example.com",
    amount=5000,
    tax=500,
    total_amount=5500,
    issue_date=date.today(),
    due_date=date.today(),
    status="Pending"
)

print(invoice)