from collections.abc import Sequence
from sqlmodel import Session, select

from .models import Producto
from .schemas import ProductoCreate


class ProductoRepository:
    def __init__(self, session: Session) -> None:
        self._session = session

    def create(self, data: ProductoCreate) -> Producto:
        producto = Producto(**data.model_dump())
        self._session.add(producto)
        self._session.flush()
        return producto

    def get_all(self, skip: int = 0, limit: int = 10) -> Sequence[Producto]:
        query = select(Producto).where(Producto.activo == True).offset(skip).limit(limit)
        return self._session.exec(query).all()

    def get_by_id(self, id: int) -> Producto | None:
        producto = self._session.get(Producto, id)
        if producto and not producto.activo:
            return None
        return producto

    def update(self, id: int, data: ProductoCreate) -> Producto | None:
        producto = self.get_by_id(id)
        if not producto:
            return None
        for key, value in data.model_dump().items():
            setattr(producto, key, value)
        self._session.flush()
        return producto

    def soft_delete(self, id: int) -> Producto | None:
        producto = self.get_by_id(id)
        if not producto:
            return None
        producto.activo = False
        self._session.flush()
        return producto
