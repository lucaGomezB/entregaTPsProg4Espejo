"""BaseRepository — generic repository base class for data access."""
from typing import Generic, TypeVar, Optional, List
from sqlmodel import Session, select, col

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

    def add(self, entity: T) -> T:
        """Register a new entity with the session."""
        self.session.add(entity)
        return entity

    def update(self, entity: T) -> T:
        """Merge an existing entity into the session (attach if detached)."""
        return self.session.merge(entity)

    def delete(self, entity: T) -> None:
        """Mark an entity for deletion on next flush/commit."""
        self.session.delete(entity)

    def get_by_id(self, entity_id) -> Optional[T]:
        """Fetch a single entity by primary key, filtering soft-deletes if applicable."""
        statement = select(self.model_class).where(self._get_pk_attr() == entity_id)
        if self._is_soft_delete:
            statement = statement.where(col(self.model_class.deleted_at).is_(None))
        return self.session.exec(statement).first()

    def get_all(self, skip: int = 0, limit: int = 100) -> List[T]:
        """Fetch all non-deleted entities, paginated."""
        statement = select(self.model_class)
        if self._is_soft_delete:
            statement = statement.where(col(self.model_class.deleted_at).is_(None))
        statement = statement.offset(skip).limit(limit)
        return self.session.exec(statement).all()
