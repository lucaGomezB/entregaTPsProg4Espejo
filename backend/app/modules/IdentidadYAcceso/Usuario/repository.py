"""
Usuario repository — data access layer for User.

Extends BaseRepository with email lookup and eager-loaded role queries.
"""
from typing import Optional
from sqlmodel import Session, select, col
from app.models.base_repository import BaseRepository
from .models import Usuario


class UsuarioRepository(BaseRepository[Usuario]):
    """Repository for Usuario with email lookup and role eager-loading."""

    def __init__(self, session: Session):
        super().__init__(session, Usuario)

    def get_by_id(self, usuario_id: int) -> Optional[Usuario]:
        """Fetch a single active user by ID."""
        statement = select(Usuario).where(
            Usuario.id == usuario_id,
            col(Usuario.activo).is_(True),
        )
        return self.session.exec(statement).first()

    def get_by_email(self, email: str) -> Optional[Usuario]:
        """Fetch a single active user by email."""
        statement = select(Usuario).where(
            Usuario.email == email,
            col(Usuario.activo).is_(True),
        )
        return self.session.exec(statement).first()

    def get_with_roles(self, usuario_id: int) -> Optional[Usuario]:
        """Fetch an active user with their roles (placeholder for future role system)."""
        statement = select(Usuario).where(
            Usuario.id == usuario_id,
            col(Usuario.activo).is_(True),
        )
        return self.session.exec(statement).first()
