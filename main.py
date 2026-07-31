from fastapi import FastAPI

from app.database.database import Base, engine
from app.routers.hr import router as hr_router

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="HR Leave Management API",
    version="1.0.0"
)

# Register the HR router
app.include_router(hr_router)


@app.get("/")
def root():
    return {
        "message": "HR Leave Management API is running successfully!"
    }