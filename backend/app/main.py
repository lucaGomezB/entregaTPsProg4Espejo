from contextlib import asynccontextmanager
from collections.abc import AsyncGenerator
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from core.database import init_db
from app.error_handlers import _register_handlers
from app.modules.CatalogoDeProductos.Producto.router import router as producto_router
from app.modules.CatalogoDeProductos.Categoria.router import router as categoria_router
from app.modules.CatalogoDeProductos.Ingrediente.router import router as ingrediente_router
from app.modules.CatalogoDeProductos.UnidadMedida.router import router as unidad_medida_router
from app.modules.VentasPagosTrazabilidad.Pedido.router import router as pedido_router


@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncGenerator[None, None]:
    init_db()
    yield


def create_app() -> FastAPI:
    app = FastAPI(
        title="API Catalogo de Productos",
        description="CRUD completo para Productos, Categorias, Ingredientes y Unidades de Medida.",
        version="2.0.0",
        lifespan=lifespan,
    )

    _register_handlers(app)

    app.add_middleware(
        CORSMiddleware,
        allow_origins=["http://localhost:5173"],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    app.include_router(producto_router)
    app.include_router(categoria_router)
    app.include_router(ingrediente_router)
    app.include_router(unidad_medida_router)
    app.include_router(pedido_router)

    return app


app = create_app()
