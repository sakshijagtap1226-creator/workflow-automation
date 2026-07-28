from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database.database import Base, engine
from app.database import base

from app.router.auth import router as auth_router
from app.router.finance import router as finance_router
from app.router.hr import router as hr_router
from app.router.support import router as support_router
from app.router.workflow import router as workflow_router
from app.router import finance

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AI Workflow Automation API",
    version="1.0.0"
)

# ✅ Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # React frontend URL
    allow_credentials=True,
    allow_methods=["*"],  # Allow all HTTP methods
    allow_headers=["*"],  # Allow all headers
)

# Routers
app.include_router(auth_router)
app.include_router(hr_router)
app.include_router(support_router)
app.include_router(workflow_router)
app.include_router(finance_router, prefix="/api/finance", tags=["Finance"])

@app.get("/")
def root():
    return {"message": "Backend Running Successfully 🚀"}

@app.get("/profile")
def profile():
    return {"message": "Profile API Working"}
