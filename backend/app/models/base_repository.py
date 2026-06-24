"""BaseRepository — generic repository base class for data access."""
from typing import Generic, TypeVar
from sqlmodel import Session

T = TypeVar("T")


class BaseRepository(Generic[T]):
    """Generic repository base with session and model class access.

    Subclasses override get_by_id, get_all, and count_all with
    their own implementations that filter by soft-delete (deleted_at IS NULL)
    and any other domain-specific conditions.

    Attributes:
        session: The SQLModel/SQLAlchemy session for database operations.
        model_class: The SQLModel class this repository operates on.
    """

    def __init__(self, session: Session, model_class: type[T]):
        self.session = session
        self.model_class = model_class

    def _get_pk_attr(self):
        """Return the primary key column attribute for ordering queries."""
        return self.model_class.id

    @property
    def _is_soft_delete(self) -> bool:
        """Whether this model uses logical deletion (has deleted_at column)."""
        return hasattr(self.model_class, "deleted_at")
