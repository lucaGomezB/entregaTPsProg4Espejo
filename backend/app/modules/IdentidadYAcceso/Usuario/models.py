"""
Usuario model — user entity for identity and access management.

Each user has:
    - Basic profile fields (nombre, apellido, email)
    - Authentication fields (password_hash, activo)
    - Relationships to orders (pedidos), delivery addresses (direcciones), and roles.
"""
from typing import Optional, List, TYPE_CHECKING
from sqlmodel import SQLModel, Field, Relationship
from app.models.base import TimestampModel

if TYPE_CHECKING:
    from app.modules.VentasPagosTrazabilidad.Pedido.models import Pedido
    from ..DireccionEntrega.models import DireccionEntrega


class Usuario(TimestampModel, table=True):
    """User table. Maps to 'usuario' table."""

    __tablename__ = "usuario"

    id: Optional[int] = Field(default=None, primary_key=True)
    nombre: str = Field(max_length=100)
    apellido: str = Field(max_length=100)
    email: str = Field(unique=True, max_length=255)
    password_hash: str = Field(max_length=255)
    activo: bool = Field(default=True)

    pedidos: List["app.modules.VentasPagosTrazabilidad.Pedido.models.Pedido"] = Relationship(back_populates="usuario")
    direcciones: List["app.modules.IdentidadYAcceso.DireccionEntrega.models.DireccionEntrega"] = Relationship(back_populates="usuario")

    @property
    def roles(self) -> list:
        """Stub: returns admin role list for development."""
        class _Rol:
            codigo: str
            nombre: str
            def __init__(self, codigo: str, nombre: str):
                self.codigo = codigo
                self.nombre = nombre
        return [_Rol("ADMIN", "Administrador"), _Rol("PEDIDOS", "Pedidos")]
