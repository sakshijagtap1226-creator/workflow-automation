from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)


class LoginRequest(BaseModel):
    username: str
    password: str


@router.get("/")
def auth_home():
    return {
        "message": "Authentication API is working"
    }


@router.post("/login")
def login(data: LoginRequest):
    # Temporary login (replace with JWT authentication later)
    return {
        "message": "Login successful",
        "username": data.username
    }


@router.post("/register")
def register(data: LoginRequest):
    # Temporary register (replace with database logic later)
    return {
        "message": "User registered successfully",
        "username": data.username
    }