"""
DireccionEntrega model — delivery address entity.

Each user can have multiple delivery addresses. One address is marked
as the principal/default (es_principal).
"""
from typing import Optional, TYPE_CHECKING
from sqlmodel import SQLModel, Field, Relationship
from app.models.base import TimestampModel

if TYPE_CHECKING:
    from ..Usuario.models import Usuario


class DireccionEntrega(TimestampModel, table=True):
    """Delivery address table. Maps to 'direcciones_entrega' table."""

    __tablename__ = "direcciones_entrega"

    id: Optional[int] = Field(default=None, primary_key=True)
    usuario_id: int = Field(foreign_key="usuario.id", nullable=False)
    linea1: str = Field(max_length=255)
    linea2: Optional[str] = Field(default=None)
    ciudad: str = Field(max_length=100)
    codigo_postal: Optional[str] = Field(default=None, max_length=20)
    es_principal: bool = Field(default=False)

    usuario: "app.modules.IdentidadYAcceso.Usuario.models.Usuario" = Relationship(back_populates="direcciones")
