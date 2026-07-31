from fastapi import FastAPI, Depends

from app.database.database import Base, engine
from app.database import base

from app.auth.router import router as auth_router
from app.support.router import router as support_router
from app.workflows.router import router as workflow_router

from app.auth.dependencies import get_current_user

from app.notification.router import router as notification_router

from app.dashboard.router import router as dashboard_router

from fastapi.middleware.cors import CORSMiddleware

# Create database tables
Base.metadata.create_all(bind=engine)

# Create FastAPI app FIRST
app = FastAPI(
    title="AI Workflow Automation API",
    version="1.0.0"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routers
app.include_router(auth_router)
app.include_router(support_router)
app.include_router(workflow_router)
app.include_router(notification_router)
app.include_router(dashboard_router)

@app.get("/")
def root():
    return {
        "message": "Backend Running Successfully 🚀"
    }

@app.get("/profile")
def profile(current_user=Depends(get_current_user)):
    return current_user