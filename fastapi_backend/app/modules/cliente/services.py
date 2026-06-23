from app.exceptions import BusinessRuleError, NotFoundError
from app.uow import UnitOfWork
from .privilegiosClienteENUM import privilegiosCliente
from .schemas import ClienteCreate, ClienteRead


def crear(data: ClienteCreate, uow: UnitOfWork) -> ClienteRead:
    repo = uow.cliente_repository
    cliente = repo.create(data)
    return ClienteRead(**cliente.model_dump())


def obtener_todos(skip: int, limit: int, uow: UnitOfWork) -> list[ClienteRead]:
    repo = uow.cliente_repository
    clientes = repo.get_all(skip, limit)
    return [ClienteRead(**c.model_dump()) for c in clientes]


def obtener_por_id(id: int, uow: UnitOfWork) -> ClienteRead:
    repo = uow.cliente_repository
    cliente = repo.get_by_id(id)
    if not cliente:
        raise NotFoundError("Cliente", id)
    return ClienteRead(**cliente.model_dump())


def actualizar_total(id: int, data: ClienteCreate, uow: UnitOfWork) -> ClienteRead:
    repo = uow.cliente_repository
    cliente = repo.update(id, data)
    if not cliente:
        raise NotFoundError("Cliente", id)
    return ClienteRead(**cliente.model_dump())


def desactivar(id: int, uow: UnitOfWork) -> ClienteRead:
    repo = uow.cliente_repository
    cliente = repo.soft_delete(id)
    if not cliente:
        raise NotFoundError("Cliente", id)
    return ClienteRead(**cliente.model_dump())


def promover_cliente(id: int, uow: UnitOfWork) -> ClienteRead:
    repo = uow.cliente_repository
    cliente = repo.get_by_id(id)
    if not cliente:
        raise NotFoundError("Cliente", id)

    jerarquia = {
        privilegiosCliente.BASICO: privilegiosCliente.PREMIUM,
        privilegiosCliente.PREMIUM: privilegiosCliente.VIP,
        privilegiosCliente.VIP: None,
    }

    nuevo_privilegio = jerarquia[cliente.privilegio]
    if nuevo_privilegio is None:
        raise BusinessRuleError("El cliente ya tiene el maximo privilegio (VIP)")

    cliente.privilegio = nuevo_privilegio
    uow.flush()
    return ClienteRead(**cliente.model_dump())


def degradar_cliente(id: int, uow: UnitOfWork) -> ClienteRead:
    repo = uow.cliente_repository
    cliente = repo.get_by_id(id)
    if not cliente:
        raise NotFoundError("Cliente", id)

    jerarquia = {
        privilegiosCliente.VIP: privilegiosCliente.PREMIUM,
        privilegiosCliente.PREMIUM: privilegiosCliente.BASICO,
        privilegiosCliente.BASICO: None,
    }

    nuevo_privilegio = jerarquia[cliente.privilegio]
    if nuevo_privilegio is None:
        raise BusinessRuleError("El cliente ya tiene el minimo privilegio (BASICO)")

    cliente.privilegio = nuevo_privilegio
    uow.flush()
    return ClienteRead(**cliente.model_dump())
