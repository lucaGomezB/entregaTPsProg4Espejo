"""Auth dependencies — stub for development (no real auth yet).

When the full auth module is implemented, replace this with real JWT
validation, role checking, and user injection.
"""
from typing import List
from fastapi import Depends
from sqlmodel import Session
from core.database import get_session
from app.modules.IdentidadYAcceso.Usuario.models import Usuario
from app.modules.IdentidadYAcceso.Usuario.repository import UsuarioRepository


def require_roles(allowed_roles: List[str]):
    """Stub dependency factory that returns a dummy admin user for development.

    In production, this would:
    1. Extract the JWT from the Authorization header
    2. Validate the token
    3. Extract the user's roles
    4. Check that at least one role is in allowed_roles
    5. Raise 401/403 if not authorized

    Args:
        allowed_roles: List of role names that are allowed (e.g., ["ADMIN", "STOCK"])

    Returns:
        A callable FastAPI dependency that returns a Usuario.
    """

    async def dependency(session: Session = Depends(get_session)):
        repo = UsuarioRepository(session)
        user = repo.get_by_id(1)
        if not user:
            user = Usuario(
                nombre="Admin",
                apellido="Sistema",
                email="admin@foodstore.com",
                password_hash="stub",
                activo=True,
            )
            session.add(user)
            session.commit()
            session.refresh(user)
        return user

    return dependency


def get_current_user(session: Session = Depends(get_session)):
    """Stub dependency that returns a dummy user (id=1) for development."""
    repo = UsuarioRepository(session)
    user = repo.get_by_id(1)
    if not user:
        user = Usuario(
            nombre="Admin",
            apellido="Sistema",
            email="admin@foodstore.com",
            password_hash="stub",
            activo=True,
        )
        session.add(user)
        session.commit()
        session.refresh(user)
    return user
