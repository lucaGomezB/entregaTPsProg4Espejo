"""Base model classes: TimestampModel, SoftDeleteModel, and utilities."""
from datetime import datetime, timezone
from typing import Optional
from sqlmodel import SQLModel, Field


def get_utc_now() -> datetime:
    """Return the current UTC datetime with timezone awareness.

    Used as a default factory for timestamp fields and for setting
    deleted_at when performing soft-deletes.
    """
    return datetime.now(timezone.utc)


class TimestampModel(SQLModel):
    """Mixin that adds created_at and updated_at timestamp columns.

    Inherit from this in any model that needs automatic timestamp tracking.
    created_at is set once on creation; updated_at should be set manually
    on updates.
    """

    created_at: datetime = Field(default_factory=get_utc_now, nullable=False)
    updated_at: Optional[datetime] = Field(default=None, nullable=True)


class SoftDeleteModel(SQLModel):
    """Mixin that adds a deleted_at column for logical deletion.

    Rows are never physically deleted — instead, deleted_at is set to
    the current UTC timestamp. Repositories filter WHERE deleted_at IS NULL
    to exclude soft-deleted records.
    """

    deleted_at: Optional[datetime] = Field(default=None, nullable=True)
