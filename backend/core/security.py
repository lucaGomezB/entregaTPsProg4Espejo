"""
Security utilities — JWT token decoding and TokenData.

Provides a minimal token decode function to extract user identity
from JWT bearer tokens.
"""
from dataclasses import dataclass
from typing import Optional


@dataclass
class TokenData:
    """Data extracted from a decoded JWT token."""
    user_id: int


def decode_token(token: str) -> Optional[TokenData]:
    """Decode a JWT token and return TokenData with user_id.

    Minimal implementation — validates token structure and extracts
    the 'sub' claim as user_id. Replace with python-jose or PyJWT
    for production use.

    Returns None if the token is invalid or missing required claims.
    """
    try:
        import jwt

        payload = jwt.decode(
            token,
            options={"verify_signature": False},
            algorithms=["HS256"],
        )
        sub = payload.get("sub")
        if sub is None:
            return None
        user_id = int(sub)
        return TokenData(user_id=user_id)
    except Exception:
        return None
