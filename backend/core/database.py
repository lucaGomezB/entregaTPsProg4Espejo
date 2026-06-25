from sqlmodel import SQLModel, Session, create_engine, select

SQLALCHEMY_DATABASE_URL = "postgresql://postgres:@localhost:5432/bd_tp4_backend"

engine = create_engine(SQLALCHEMY_DATABASE_URL, echo=False)


def get_session():
    with Session(engine) as session:
        yield session


def _seed_catalogs(session: Session) -> None:
    from app.modules.VentasPagosTrazabilidad.EstadoPedido.models import EstadoPedido
    from app.modules.VentasPagosTrazabilidad.FormaPago.models import FormaPago
    from app.modules.IdentidadYAcceso.Usuario.models import Usuario
    from app.modules.IdentidadYAcceso.DireccionEntrega.models import DireccionEntrega

    estados = [
        ("PENDIENTE", "Pendiente", 1, False),
        ("CONFIRMADO", "Confirmado", 2, False),
        ("EN_PREP", "En preparacion", 3, False),
        ("ENTREGADO", "Entregado", 4, True),
        ("CANCELADO", "Cancelado", 5, True),
    ]
    for codigo, descripcion, orden, es_terminal in estados:
        if not session.exec(select(EstadoPedido).where(EstadoPedido.codigo == codigo)).first():
            session.add(EstadoPedido(codigo=codigo, descripcion=descripcion, orden=orden, es_terminal=es_terminal))

    formas_pago = [
        ("EFECTIVO", "Efectivo", True),
        ("PAGO_LOCAL", "Pago Local", True),
        ("MERCADOPAGO", "MercadoPago", False),
    ]
    for codigo, descripcion, habilitado in formas_pago:
        if not session.exec(select(FormaPago).where(FormaPago.codigo == codigo)).first():
            session.add(FormaPago(codigo=codigo, descripcion=descripcion, habilitado=habilitado))

    if not session.exec(select(Usuario).where(Usuario.id == 1)).first():
        session.add(Usuario(
            id=1,
            nombre="Admin",
            apellido="Sistema",
            email="admin@sistema.local",
            password_hash="dev",
            activo=True,
        ))

    if not session.exec(select(DireccionEntrega).where(DireccionEntrega.id == 1)).first():
        session.add(DireccionEntrega(
            id=1,
            usuario_id=1,
            linea1="Calle Principal 123",
            ciudad="Ciudad",
            es_principal=True,
        ))

    session.commit()


def init_db():
    # Ensure ALL models are imported before create_all() so SQLModel.metadata
    # knows about every table. Missing imports cause "NoReferencedTableError"
    # when FK targets aren't registered.
    import app.modules.CatalogoDeProductos.Producto.models  # noqa: F401
    import app.modules.CatalogoDeProductos.Categoria.models  # noqa: F401
    import app.modules.CatalogoDeProductos.Ingrediente.models  # noqa: F401
    import app.modules.CatalogoDeProductos.UnidadMedida.models  # noqa: F401
    import app.modules.CatalogoDeProductos.producto_categoria  # noqa: F401
    import app.modules.CatalogoDeProductos.producto_ingrediente  # noqa: F401
    import app.modules.VentasPagosTrazabilidad.Pedido.models  # noqa: F401
    import app.modules.VentasPagosTrazabilidad.DetallePedido.models  # noqa: F401
    import app.modules.VentasPagosTrazabilidad.EstadoPedido.models  # noqa: F401
    import app.modules.VentasPagosTrazabilidad.FormaPago.models  # noqa: F401
    import app.modules.VentasPagosTrazabilidad.HistorialEstadoPedido.models  # noqa: F401
    import app.modules.VentasPagosTrazabilidad.Pago.models  # noqa: F401
    import app.modules.IdentidadYAcceso.Usuario.models  # noqa: F401
    import app.modules.IdentidadYAcceso.DireccionEntrega.models  # noqa: F401
    import app.modules.VentasPagosTrazabilidad.CarritoSnapshot.models  # noqa: F401

    import sqlalchemy as sa
    insp = sa.inspect(engine)

    tables_to_recreate = ["estadopedido", "formapago", "pago", "historialestadopedido"]
    needs_recreate = False
    for tbl in tables_to_recreate:
        if tbl in insp.get_table_names():
            cols = {c["name"] for c in insp.get_columns(tbl)}
            if "created_at" not in cols:
                needs_recreate = True
                break

    if needs_recreate:
        with engine.begin() as conn:
            for tbl in tables_to_recreate:
                conn.execute(sa.text(f"DROP TABLE IF EXISTS {tbl} CASCADE"))

    SQLModel.metadata.create_all(engine)

    with Session(engine) as session:
        _seed_catalogs(session)
