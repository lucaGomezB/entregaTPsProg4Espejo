"""
DireccionEntrega repository — data access layer for delivery addresses.
"""
from typing import Optional, List
from sqlmodel import Session, select
from app.models.base_repository import BaseRepository
from .models import DireccionEntrega


class DireccionEntregaRepository(BaseRepository[DireccionEntrega]):
    """Repository for DireccionEntrega with user-scoped queries."""

    def __init__(self, session: Session):
        super().__init__(session, DireccionEntrega)

    def get_by_id(self, direccion_id: int) -> Optional[DireccionEntrega]:
        """Fetch a single delivery address by ID."""
        statement = select(DireccionEntrega).where(
            DireccionEntrega.id == direccion_id
        )
        return self.session.exec(statement).first()

    def get_principal(self, usuario_id: int) -> Optional[DireccionEntrega]:
        """Fetch the principal (default) delivery address for a user."""
        statement = select(DireccionEntrega).where(
            DireccionEntrega.usuario_id == usuario_id,
            DireccionEntrega.es_principal.is_(True),
        )
        return self.session.exec(statement).first()

    def get_by_usuario(self, usuario_id: int) -> List[DireccionEntrega]:
        """Fetch all delivery addresses for a user."""
        statement = select(DireccionEntrega).where(
            DireccionEntrega.usuario_id == usuario_id
        ).order_by(DireccionEntrega.id.desc())
        return self.session.exec(statement).all()
