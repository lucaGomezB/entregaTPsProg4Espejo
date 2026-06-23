from app.exceptions import NotFoundError
from app.uow import UnitOfWork
from .schemas import ProductoCreate, ProductoRead, ProductoStockResponse


def crear(data: ProductoCreate, uow: UnitOfWork) -> ProductoRead:
    repo = uow.producto_repository
    producto = repo.create(data)
    return ProductoRead(**producto.model_dump())


def obtener_todos(skip: int, limit: int, uow: UnitOfWork) -> list[ProductoRead]:
    repo = uow.producto_repository
    productos = repo.get_all(skip, limit)
    return [ProductoRead(**p.model_dump()) for p in productos]


def obtener_por_id(id: int, uow: UnitOfWork) -> ProductoRead:
    repo = uow.producto_repository
    producto = repo.get_by_id(id)
    if not producto:
        raise NotFoundError("Producto", id)
    return ProductoRead(**producto.model_dump())


def actualizar_total(id: int, data: ProductoCreate, uow: UnitOfWork) -> ProductoRead:
    repo = uow.producto_repository
    producto = repo.update(id, data)
    if not producto:
        raise NotFoundError("Producto", id)
    return ProductoRead(**producto.model_dump())


def desactivar(id: int, uow: UnitOfWork) -> ProductoRead:
    repo = uow.producto_repository
    producto = repo.soft_delete(id)
    if not producto:
        raise NotFoundError("Producto", id)
    return ProductoRead(**producto.model_dump())


def obtener_estado_stock(id: int, uow: UnitOfWork) -> ProductoStockResponse:
    repo = uow.producto_repository
    producto = repo.get_by_id(id)
    if not producto:
        raise NotFoundError("Producto", id)

    alerta_stock = producto.stock < producto.stock_minimo

    return ProductoStockResponse(
        stock=producto.stock,
        bajo_stock_minimo=alerta_stock,
        activo=producto.activo,
    )
