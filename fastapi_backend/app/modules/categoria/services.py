from app.exceptions import NotFoundError
from app.uow import UnitOfWork
from .schemas import CategoriaCreate, CategoriaRead


def crear(data: CategoriaCreate, uow: UnitOfWork) -> CategoriaRead:
    repo = uow.categoria_repository
    categoria = repo.create(data)
    return CategoriaRead(**categoria.model_dump())


def obtener_todas(skip: int, limit: int, uow: UnitOfWork) -> list[CategoriaRead]:
    repo = uow.categoria_repository
    categorias = repo.get_all(skip, limit)
    return [CategoriaRead(**c.model_dump()) for c in categorias]


def obtener_por_id(id: int, uow: UnitOfWork) -> CategoriaRead:
    repo = uow.categoria_repository
    categoria = repo.get_by_id(id)
    if not categoria:
        raise NotFoundError("Categoria", id)
    return CategoriaRead(**categoria.model_dump())


def actualizar_total(id: int, data: CategoriaCreate, uow: UnitOfWork) -> CategoriaRead:
    repo = uow.categoria_repository
    categoria = repo.update(id, data)
    if not categoria:
        raise NotFoundError("Categoria", id)
    return CategoriaRead(**categoria.model_dump())


def desactivar(id: int, uow: UnitOfWork) -> CategoriaRead:
    repo = uow.categoria_repository
    categoria = repo.soft_delete(id)
    if not categoria:
        raise NotFoundError("Categoria", id)
    return CategoriaRead(**categoria.model_dump())
