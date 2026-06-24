from collections.abc import Generator
from contextlib import contextmanager
from fastapi import Depends
from sqlmodel import Session

from core.database import get_session
from .modules.producto.repository import ProductoRepository
from .modules.categoria.repository import CategoriaRepository
from .modules.cliente.repository import ClienteRepository
from .modules.producto_categoria.repository import ProductoCategoriaRepository


class UnitOfWork:
    def __init__(self, session: Session):
        self._session = session
        self._producto_repo: ProductoRepository | None = None
        self._categoria_repo: CategoriaRepository | None = None
        self._cliente_repo: ClienteRepository | None = None
        self._producto_categoria_repo: ProductoCategoriaRepository | None = None

    @property
    def producto_repository(self) -> ProductoRepository:
        if self._producto_repo is None:
            self._producto_repo = ProductoRepository(self._session)
        return self._producto_repo

    @property
    def categoria_repository(self) -> CategoriaRepository:
        if self._categoria_repo is None:
            self._categoria_repo = CategoriaRepository(self._session)
        return self._categoria_repo

    @property
    def cliente_repository(self) -> ClienteRepository:
        if self._cliente_repo is None:
            self._cliente_repo = ClienteRepository(self._session)
        return self._cliente_repo

    @property
    def producto_categoria_repository(self) -> ProductoCategoriaRepository:
        if self._producto_categoria_repo is None:
            self._producto_categoria_repo = ProductoCategoriaRepository(self._session)
        return self._producto_categoria_repo

    def commit(self):
        self._session.commit()

    def rollback(self):
        self._session.rollback()

    def flush(self):
        self._session.flush()


@contextmanager
def get_uow(session: Session) -> Generator[UnitOfWork, None, None]:
    uow = UnitOfWork(session)
    try:
        yield uow
        uow.commit()
    except Exception:
        uow.rollback()
        raise


def get_uow_dep(session: Session = Depends(get_session)) -> Generator[UnitOfWork, None, None]:
    with get_uow(session) as uow:
        yield uow
