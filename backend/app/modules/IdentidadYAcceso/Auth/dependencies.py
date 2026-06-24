"""Auth dependencies — stub for development (no real auth yet).

When the full auth module is implemented, replace this with real JWT
validation, role checking, and user injection.
"""
from typing import List


def require_roles(allowed_roles: List[str]):
    """Stub dependency factory that always passes — bypasses auth for development.

    In production, this would:
    1. Extract the JWT from the Authorization header
    2. Validate the token
    3. Extract the user's roles
    4. Check that at least one role is in allowed_roles
    5. Raise 401/403 if not authorized

    Args:
        allowed_roles: List of role names that are allowed (e.g., ["ADMIN", "STOCK"])

    Returns:
        A callable FastAPI dependency (currently a no-op).
    """

    async def dependency():
        return None

    return dependency
