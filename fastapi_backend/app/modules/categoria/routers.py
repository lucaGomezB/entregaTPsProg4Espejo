from fastapi import APIRouter, Depends, Path, Query, status
from typing import List

from app.uow import UnitOfWork, get_uow_dep
from . import schemas, services

router = APIRouter(prefix="/categorias", tags=["Categorias"])


@router.post(
    "/", response_model=schemas.CategoriaRead, status_code=status.HTTP_201_CREATED
)
def alta_categoria(
    categoria: schemas.CategoriaCreate,
    uow: UnitOfWork = Depends(get_uow_dep),
):
    return services.crear(categoria, uow)


@router.get(
    "/", response_model=List[schemas.CategoriaRead], status_code=status.HTTP_200_OK
)
def listar_categorias(
    skip: int = Query(0, ge=0),
    limit: int = Query(10, le=50),
    uow: UnitOfWork = Depends(get_uow_dep),
):
    return services.obtener_todas(skip, limit, uow)


@router.get(
    "/{id}", response_model=schemas.CategoriaRead, status_code=status.HTTP_200_OK
)
def detalle_categoria(
    id: int = Path(gt=0),
    uow: UnitOfWork = Depends(get_uow_dep),
):
    return services.obtener_por_id(id, uow)


@router.put(
    "/{id}", response_model=schemas.CategoriaRead, status_code=status.HTTP_200_OK
)
def actualizar_categoria(
    categoria: schemas.CategoriaCreate,
    id: int = Path(gt=0),
    uow: UnitOfWork = Depends(get_uow_dep),
):
    return services.actualizar_total(id, categoria, uow)


@router.put(
    "/{id}/desactivar",
    response_model=schemas.CategoriaRead,
    status_code=status.HTTP_200_OK,
)
def borrado_logico(
    id: int = Path(gt=0),
    uow: UnitOfWork = Depends(get_uow_dep),
):
    return services.desactivar(id, uow)
