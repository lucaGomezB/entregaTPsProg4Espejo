from fastapi import APIRouter, Depends, Path, Query, status
from typing import List

from app.uow import UnitOfWork, get_uow_dep
from . import schemas, services

router = APIRouter(prefix="/productos-categorias", tags=["Productos-Categorias"])


@router.post(
    "/", response_model=schemas.ProductoCategoriaRead, status_code=status.HTTP_201_CREATED
)
def crear_relacion(
    pc: schemas.ProductoCategoriaCreate,
    uow: UnitOfWork = Depends(get_uow_dep),
):
    return services.crear(pc, uow)


@router.get(
    "/", response_model=List[schemas.ProductoCategoriaRead], status_code=status.HTTP_200_OK
)
def listar_relaciones(
    skip: int = Query(0, ge=0),
    limit: int = Query(10, le=50),
    uow: UnitOfWork = Depends(get_uow_dep),
):
    return services.obtener_todas(skip, limit, uow)


@router.get(
    "/{id}", response_model=schemas.ProductoCategoriaRead, status_code=status.HTTP_200_OK
)
def detalle_relacion(
    id: int = Path(gt=0),
    uow: UnitOfWork = Depends(get_uow_dep),
):
    return services.obtener_por_id(id, uow)


@router.get(
    "/producto/{producto_id}",
    response_model=List[schemas.ProductoCategoriaRead],
    status_code=status.HTTP_200_OK,
)
def filtrar_por_producto(
    producto_id: int = Path(gt=0),
    uow: UnitOfWork = Depends(get_uow_dep),
):
    return services.obtener_por_producto(producto_id, uow)


@router.get(
    "/categoria/{categoria_id}",
    response_model=List[schemas.ProductoCategoriaRead],
    status_code=status.HTTP_200_OK,
)
def filtrar_por_categoria(
    categoria_id: int = Path(gt=0),
    uow: UnitOfWork = Depends(get_uow_dep),
):
    return services.obtener_por_categoria(categoria_id, uow)


@router.put(
    "/{id}/desactivar",
    response_model=schemas.ProductoCategoriaRead,
    status_code=status.HTTP_200_OK,
)
def borrado_logico(
    id: int = Path(gt=0),
    uow: UnitOfWork = Depends(get_uow_dep),
):
    return services.desactivar(id, uow)
