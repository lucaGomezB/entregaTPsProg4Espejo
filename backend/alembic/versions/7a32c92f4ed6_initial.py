"""initial

Revision ID: 7a32c92f4ed6
Revises:
Create Date: 2026-06-22 20:49:13.432310

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa
import sqlmodel

revision: str = "7a32c92f4ed6"
down_revision: Union[str, None] = None
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.create_table(
        "categorias",
        sa.Column("id", sa.Integer(), autoincrement=True, nullable=False),
        sa.Column("codigo", sqlmodel.String(length=10), nullable=False),
        sa.Column("descripcion", sqlmodel.String(), nullable=False),
        sa.Column("activo", sa.Boolean(), nullable=False, server_default=sa.text("true")),
        sa.PrimaryKeyConstraint("id"),
    )
    op.create_index(op.f("ix_categorias_codigo"), "categorias", ["codigo"], unique=True)

    op.create_table(
        "clientes",
        sa.Column("id", sa.Integer(), autoincrement=True, nullable=False),
        sa.Column("nombre", sqlmodel.String(length=100), nullable=False),
        sa.Column("apellido", sqlmodel.String(length=100), nullable=False),
        sa.Column("email", sqlmodel.String(), nullable=False),
        sa.Column("privilegio", sqlmodel.String(), nullable=False, server_default="BASICO"),
        sa.Column("activo", sa.Boolean(), nullable=False, server_default=sa.text("true")),
        sa.PrimaryKeyConstraint("id"),
    )
    op.create_index(op.f("ix_clientes_email"), "clientes", ["email"], unique=True)

    op.create_table(
        "productos",
        sa.Column("id", sa.Integer(), autoincrement=True, nullable=False),
        sa.Column("nombre", sqlmodel.String(), nullable=False),
        sa.Column("categoria", sqlmodel.String(length=10), nullable=False),
        sa.Column("precio", sa.Float(), nullable=False),
        sa.Column("stock", sa.Integer(), nullable=False),
        sa.Column("stock_minimo", sa.Integer(), nullable=False),
        sa.Column("activo", sa.Boolean(), nullable=False, server_default=sa.text("true")),
        sa.PrimaryKeyConstraint("id"),
    )
    op.create_index(op.f("ix_productos_nombre"), "productos", ["nombre"])


def downgrade() -> None:
    op.drop_index(op.f("ix_productos_nombre"), table_name="productos")
    op.drop_table("productos")
    op.drop_index(op.f("ix_clientes_email"), table_name="clientes")
    op.drop_table("clientes")
    op.drop_index(op.f("ix_categorias_codigo"), table_name="categorias")
    op.drop_table("categorias")
