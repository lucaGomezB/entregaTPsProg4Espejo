from collections.abc import Sequence
from sqlmodel import Session, select

from .models import Cliente
from .schemas import ClienteCreate


class ClienteRepository:
    def __init__(self, session: Session) -> None:
        self._session = session

    def create(self, data: ClienteCreate) -> Cliente:
        cliente = Cliente(**data.model_dump())
        self._session.add(cliente)
        self._session.flush()
        return cliente

    def get_all(self, skip: int = 0, limit: int = 10) -> Sequence[Cliente]:
        query = select(Cliente).where(Cliente.activo == True).offset(skip).limit(limit)
        return self._session.exec(query).all()

    def get_by_id(self, id: int) -> Cliente | None:
        cliente = self._session.get(Cliente, id)
        if cliente and not cliente.activo:
            return None
        return cliente

    def update(self, id: int, data: ClienteCreate) -> Cliente | None:
        cliente = self.get_by_id(id)
        if not cliente:
            return None
        for key, value in data.model_dump().items():
            setattr(cliente, key, value)
        self._session.flush()
        return cliente

    def soft_delete(self, id: int) -> Cliente | None:
        cliente = self.get_by_id(id)
        if not cliente:
            return None
        cliente.activo = False
        self._session.flush()
        return cliente
