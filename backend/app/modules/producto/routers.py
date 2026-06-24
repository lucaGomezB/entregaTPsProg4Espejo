from fastapi import APIRouter, Depends, Path, Query, status
from typing import List

from app.uow import UnitOfWork, get_uow_dep
from . import schemas, services

router = APIRouter(prefix="/productos", tags=["Productos"])


@router.post(
    "/", response_model=schemas.ProductoRead, status_code=status.HTTP_201_CREATED
)
def alta_producto(
    producto: schemas.ProductoCreate,
    uow: UnitOfWork = Depends(get_uow_dep),
):
    return services.crear(producto, uow)


@router.get(
    "/", response_model=List[schemas.ProductoRead], status_code=status.HTTP_200_OK
)
def listar_productos(
    skip: int = Query(0, ge=0),
    limit: int = Query(10, le=50),
    uow: UnitOfWork = Depends(get_uow_dep),
):
    return services.obtener_todos(skip, limit, uow)


@router.get(
    "/{id}", response_model=schemas.ProductoRead, status_code=status.HTTP_200_OK
)
def detalle_producto(
    id: int = Path(gt=0),
    uow: UnitOfWork = Depends(get_uow_dep),
):
    return services.obtener_por_id(id, uow)


@router.put(
    "/{id}", response_model=schemas.ProductoRead, status_code=status.HTTP_200_OK
)
def actualizar_producto(
    producto: schemas.ProductoCreate,
    id: int = Path(gt=0),
    uow: UnitOfWork = Depends(get_uow_dep),
):
    return services.actualizar_total(id, producto, uow)


@router.put(
    "/{id}/desactivar",
    response_model=schemas.ProductoRead,
    status_code=status.HTTP_200_OK,
)
def borrado_logico(
    id: int = Path(gt=0),
    uow: UnitOfWork = Depends(get_uow_dep),
):
    return services.desactivar(id, uow)


@router.get(
    "/{id}/stock",
    response_model=schemas.ProductoStockResponse,
    status_code=status.HTTP_200_OK,
)
def consultar_stock(
    id: int = Path(gt=0),
    uow: UnitOfWork = Depends(get_uow_dep),
):
    return services.obtener_estado_stock(id, uow)
