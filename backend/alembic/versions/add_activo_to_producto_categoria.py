"""add_activo_to_producto_categoria

Revision ID: add_activo_pc
Revises: producto_categoria
Create Date: 2026-06-23 00:00:00.000000

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


revision: str = "add_activo_pc"
down_revision: Union[str, None] = "producto_categoria"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column(
        "productos_categorias",
        sa.Column("activo", sa.Boolean(), nullable=False, server_default=sa.text("true")),
    )


def downgrade() -> None:
    op.drop_column("productos_categorias", "activo")
