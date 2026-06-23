from typing import Optional
from sqlmodel import SQLModel, Field


class Categoria(SQLModel, table=True):
    __tablename__ = "categorias"

    id: Optional[int] = Field(default=None, primary_key=True)
    codigo: str = Field(max_length=10, unique=True, index=True)
    descripcion: str = Field(min_length=3)
    activo: bool = True
