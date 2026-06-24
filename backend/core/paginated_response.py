"""Generic paginated response wrapper for list endpoints."""
from typing import Generic, TypeVar, List
from sqlmodel import SQLModel

T = TypeVar("T")


class PaginatedResponse(SQLModel, Generic[T]):
    """Wraps a list of items with pagination metadata.

    Fields:
        items: The list of items for the current page
        total: Total number of items across all pages
        skip:  Offset from the start of the collection
        limit: Maximum number of items per page
    """

    items: List[T]
    total: int
    skip: int
    limit: int
