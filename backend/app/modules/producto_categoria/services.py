from app.exceptions import NotFoundError
from app.uow import UnitOfWork
from .schemas import ProductoCategoriaCreate, ProductoCategoriaRead


def crear(data: ProductoCategoriaCreate, uow: UnitOfWork) -> ProductoCategoriaRead:
    repo = uow.producto_categoria_repository
    pc = repo.create(data)
    return ProductoCategoriaRead(**pc.model_dump())


def obtener_todas(skip: int, limit: int, uow: UnitOfWork) -> list[ProductoCategoriaRead]:
    repo = uow.producto_categoria_repository
    pcs = repo.get_all(skip, limit)
    return [ProductoCategoriaRead(**pc.model_dump()) for pc in pcs]


def obtener_por_id(id: int, uow: UnitOfWork) -> ProductoCategoriaRead:
    repo = uow.producto_categoria_repository
    pc = repo.get_by_id(id)
    if not pc:
        raise NotFoundError("ProductoCategoria", id)
    return ProductoCategoriaRead(**pc.model_dump())


def obtener_por_producto(producto_id: int, uow: UnitOfWork) -> list[ProductoCategoriaRead]:
    repo = uow.producto_categoria_repository
    pcs = repo.get_by_producto(producto_id)
    return [ProductoCategoriaRead(**pc.model_dump()) for pc in pcs]


def obtener_por_categoria(categoria_id: int, uow: UnitOfWork) -> list[ProductoCategoriaRead]:
    repo = uow.producto_categoria_repository
    pcs = repo.get_by_categoria(categoria_id)
    return [ProductoCategoriaRead(**pc.model_dump()) for pc in pcs]


def desactivar(id: int, uow: UnitOfWork) -> ProductoCategoriaRead:
    repo = uow.producto_categoria_repository
    pc = repo.soft_delete(id)
    if not pc:
        raise NotFoundError("ProductoCategoria", id)
    return ProductoCategoriaRead(**pc.model_dump())
