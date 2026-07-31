from fastapi_mail import FastMail, MessageSchema, ConnectionConfig

from app.config.settings import settings

conf = ConnectionConfig(
    MAIL_USERNAME=settings.MAIL_USERNAME,
    MAIL_PASSWORD=settings.MAIL_PASSWORD,
    MAIL_FROM=settings.MAIL_FROM,
    MAIL_PORT=settings.MAIL_PORT,
    MAIL_SERVER=settings.MAIL_SERVER,
    MAIL_STARTTLS=settings.MAIL_STARTTLS,
    MAIL_SSL_TLS=settings.MAIL_SSL_TLS,
    USE_CREDENTIALS=True
)
async def send_ticket_assignment_email(
    email: str,
    ticket_id: int
):
    message = MessageSchema(
        subject="New Support Ticket Assigned",
        recipients=[email],
        body=f"""
Hello,

A new support ticket has been assigned to you.

Ticket ID: {ticket_id}

Please log in to the Support Portal.

Thank you.
""",
        subtype="plain"
    )

    fm = FastMail(conf)

    await fm.send_message(message)
