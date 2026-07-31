from datetime import datetime
from pydantic import BaseModel, EmailStr


# -------------------------
# Base Schema
# -------------------------
class UserBase(BaseModel):
    full_name: str
    email: EmailStr


# -------------------------
# Register Request
# -------------------------
class UserCreate(UserBase):
    password: str
    role: str = "employee"

# -------------------------
# Login Request
# -------------------------
class UserLogin(BaseModel):
    email: EmailStr
    password: str


# -------------------------
# Response Schema
# -------------------------
class UserResponse(UserBase):
    id: int
    role: str
    is_active: bool
    created_at: datetime

    class Config:
        from_attributes = True

    
class Token(BaseModel):
    access_token: str
    token_type: str