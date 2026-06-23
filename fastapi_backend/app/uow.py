from collections.abc import Generator
from contextlib import contextmanager
from fastapi import Depends
from sqlmodel import Session

from .database import get_session
from .modules.producto.repository import ProductoRepository
from .modules.categoria.repository import CategoriaRepository
from .modules.cliente.repository import ClienteRepository


class UnitOfWork:
    def __init__(self, session: Session):
        self._session = session
        self._producto_repo: ProductoRepository | None = None
        self._categoria_repo: CategoriaRepository | None = None
        self._cliente_repo: ClienteRepository | None = None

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
