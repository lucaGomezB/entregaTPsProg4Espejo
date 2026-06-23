from typing import Optional
from sqlmodel import SQLModel, Field

from .privilegiosClienteENUM import privilegiosCliente


class Cliente(SQLModel, table=True):
    __tablename__ = "clientes"

    id: Optional[int] = Field(default=None, primary_key=True)
    nombre: str = Field(max_length=100)
    apellido: str = Field(max_length=100)
    email: str = Field(unique=True, index=True)
    privilegio: privilegiosCliente = Field(default=privilegiosCliente.BASICO)
    activo: bool = True
