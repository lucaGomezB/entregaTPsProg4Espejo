from typing import Optional
from sqlmodel import SQLModel, Field


class Producto(SQLModel, table=True):
    __tablename__ = "productos"

    id: Optional[int] = Field(default=None, primary_key=True)
    nombre: str = Field(index=True)
    categoria: str = Field(max_length=10)
    precio: float
    stock: int = Field(ge=0)
    stock_minimo: int = Field(ge=0)
    activo: bool = True
