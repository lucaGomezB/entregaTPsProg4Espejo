from collections.abc import Sequence
from sqlmodel import Session, select

from .models import Categoria
from .schemas import CategoriaCreate


class CategoriaRepository:
    def __init__(self, session: Session) -> None:
        self._session = session

    def create(self, data: CategoriaCreate) -> Categoria:
        categoria = Categoria(**data.model_dump())
        self._session.add(categoria)
        self._session.flush()
        return categoria

    def get_all(self, skip: int = 0, limit: int = 10) -> Sequence[Categoria]:
        query = select(Categoria).offset(skip).limit(limit)
        return self._session.exec(query).all()

    def get_by_id(self, id: int) -> Categoria | None:
        return self._session.get(Categoria, id)

    def update(self, id: int, data: CategoriaCreate) -> Categoria | None:
        categoria = self.get_by_id(id)
        if not categoria:
            return None
        for key, value in data.model_dump().items():
            setattr(categoria, key, value)
        self._session.flush()
        return categoria

    def soft_delete(self, id: int) -> Categoria | None:
        categoria = self.get_by_id(id)
        if not categoria:
            return None
        categoria.activo = False
        self._session.flush()
        return categoria
