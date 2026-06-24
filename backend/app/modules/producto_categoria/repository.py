from collections.abc import Sequence
from sqlmodel import Session, select

from .models import ProductoCategoria
from .schemas import ProductoCategoriaCreate


class ProductoCategoriaRepository:
    def __init__(self, session: Session) -> None:
        self._session = session

    def create(self, data: ProductoCategoriaCreate) -> ProductoCategoria:
        pc = ProductoCategoria(**data.model_dump())
        self._session.add(pc)
        self._session.flush()
        return pc

    def get_all(self, skip: int = 0, limit: int = 10) -> Sequence[ProductoCategoria]:
        query = select(ProductoCategoria).where(ProductoCategoria.activo == True).offset(skip).limit(limit)
        return self._session.exec(query).all()

    def get_by_id(self, id: int) -> ProductoCategoria | None:
        pc = self._session.get(ProductoCategoria, id)
        if pc and not pc.activo:
            return None
        return pc

    def get_by_producto(self, producto_id: int) -> Sequence[ProductoCategoria]:
        query = select(ProductoCategoria).where(
            ProductoCategoria.producto_id == producto_id,
            ProductoCategoria.activo == True,
        )
        return self._session.exec(query).all()

    def get_by_categoria(self, categoria_id: int) -> Sequence[ProductoCategoria]:
        query = select(ProductoCategoria).where(
            ProductoCategoria.categoria_id == categoria_id,
            ProductoCategoria.activo == True,
        )
        return self._session.exec(query).all()

    def soft_delete(self, id: int) -> ProductoCategoria | None:
        pc = self._session.get(ProductoCategoria, id)
        if not pc:
            return None
        pc.activo = False
        self._session.flush()
        return pc
