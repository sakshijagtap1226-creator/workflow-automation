from fastapi import APIRouter

router = APIRouter(
    prefix="/hr",
    tags=["HR"]
)

@router.get("/")
def hr_home():
    return {
        "message": "HR API is working"
    }