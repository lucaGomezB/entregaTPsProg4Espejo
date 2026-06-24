from fastapi import APIRouter, Depends, Path, Query, status
from typing import List

from app.uow import UnitOfWork, get_uow_dep
from . import schemas, services

router = APIRouter(prefix="/clientes", tags=["Clientes"])


@router.post(
    "/", response_model=schemas.ClienteRead, status_code=status.HTTP_201_CREATED
)
def alta_cliente(
    cliente: schemas.ClienteCreate,
    uow: UnitOfWork = Depends(get_uow_dep),
):
    return services.crear(cliente, uow)


@router.get(
    "/", response_model=List[schemas.ClienteRead], status_code=status.HTTP_200_OK
)
def listar_clientes(
    skip: int = Query(0, ge=0),
    limit: int = Query(10, le=50),
    uow: UnitOfWork = Depends(get_uow_dep),
):
    return services.obtener_todos(skip, limit, uow)


@router.get(
    "/{id}", response_model=schemas.ClienteRead, status_code=status.HTTP_200_OK
)
def detalle_cliente(
    id: int = Path(gt=0),
    uow: UnitOfWork = Depends(get_uow_dep),
):
    return services.obtener_por_id(id, uow)


@router.put(
    "/{id}", response_model=schemas.ClienteRead, status_code=status.HTTP_200_OK
)
def actualizar_cliente(
    cliente: schemas.ClienteCreate,
    id: int = Path(gt=0),
    uow: UnitOfWork = Depends(get_uow_dep),
):
    return services.actualizar_total(id, cliente, uow)


@router.put(
    "/{id}/promover", response_model=schemas.ClienteRead, status_code=status.HTTP_200_OK
)
def promover_cliente(
    id: int = Path(gt=0),
    uow: UnitOfWork = Depends(get_uow_dep),
):
    return services.promover_cliente(id, uow)


@router.put(
    "/{id}/degradar", response_model=schemas.ClienteRead, status_code=status.HTTP_200_OK
)
def degradar_cliente(
    id: int = Path(gt=0),
    uow: UnitOfWork = Depends(get_uow_dep),
):
    return services.degradar_cliente(id, uow)


@router.put(
    "/{id}/desactivar",
    response_model=schemas.ClienteRead,
    status_code=status.HTTP_200_OK,
)
def borrado_logico(
    id: int = Path(gt=0),
    uow: UnitOfWork = Depends(get_uow_dep),
):
    return services.desactivar(id, uow)
