from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/login")


def get_current_user(token: str = Depends(oauth2_scheme)):
    """
    Temporary authentication dependency.
    Replace this with JWT verification when the Auth module is completed.
    """

    if not token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication required"
        )

    # Temporary dummy user
    return {
        "id": 1,
        "name": "Finance Developer",
        "email": "finance@example.com",
        "role": "finance"
    }