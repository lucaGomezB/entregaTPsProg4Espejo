"""producto_categoria

Revision ID: producto_categoria
Revises: 7a32c92f4ed6
Create Date: 2026-06-22 21:00:00.000000

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


revision: str = "producto_categoria"
down_revision: Union[str, None] = "7a32c92f4ed6"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.create_table(
        "productos_categorias",
        sa.Column("id", sa.Integer(), autoincrement=True, nullable=False),
        sa.Column("producto_id", sa.Integer(), nullable=False),
        sa.Column("categoria_id", sa.Integer(), nullable=False),
        sa.ForeignKeyConstraint(["producto_id"], ["productos.id"]),
        sa.ForeignKeyConstraint(["categoria_id"], ["categorias.id"]),
        sa.PrimaryKeyConstraint("id"),
    )
    op.create_index(
        "ix_productos_categorias_producto_categoria",
        "productos_categorias",
        ["producto_id", "categoria_id"],
        unique=True,
    )


def downgrade() -> None:
    op.drop_index("ix_productos_categorias_producto_categoria", table_name="productos_categorias")
    op.drop_table("productos_categorias")
