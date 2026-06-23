from pydantic import BaseModel, Field
from typing import Optional
from .privilegiosClienteENUM import privilegiosCliente


class ClienteBase(BaseModel):
    nombre: str = Field(..., example="John")
    apellido: str = Field(..., example="Perez")
    email: str = Field(..., example="johnperez@yandex.ru")
    privilegio: privilegiosCliente = Field(default=privilegiosCliente.BASICO)
    activo: bool = True


class ClienteCreate(ClienteBase):
    pass


class ClienteUpdate(BaseModel):
    email: Optional[str] = Field(None, example="johnperez@yandex.ru")
    activo: Optional[bool] = None


class ClienteRead(ClienteBase):
    id: int
