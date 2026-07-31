from fastapi import FastAPI

from app.database.database import engine
from app.database.base import Base
from app.routers.hr import router as hr_router
from app.routers.leave import router as leave_router

Base.metadata.create_all(bind=engine)

app = FastAPI()

# Register routers
app.include_router(hr_router)
app.include_router(leave_router)


@app.get("/")
def root():
    return {
        "message": "HR Leave Management API is running!"
    }