"""
Core dependencies — FastAPI dependency injection for WebSocket management.

Provides:
    - get_ws_manager: singleton-like dependency for WSManager
    - fire_broadcast: send a message to a specific pedido room
    - fire_broadcast_admin: send a message to the admin room
"""
from typing import Any
from .websocket_manager import WSManager

_ws_manager: WSManager | None = None


def get_ws_manager() -> WSManager:
    """Return the application-wide WebSocket manager instance.

    Creates the manager on first call (lazy singleton pattern).
    """
    global _ws_manager
    if _ws_manager is None:
        _ws_manager = WSManager()
    return _ws_manager


async def fire_broadcast(ws_manager: WSManager, pedido_id: int, payload: dict[str, Any]):
    """Broadcast a message to the room for a specific order.

    Args:
        ws_manager: The WebSocket manager instance.
        pedido_id: The order ID whose room should receive the broadcast.
        payload: JSON-serializable dict with the message body.
    """
    room = f"pedido_{pedido_id}"
    await ws_manager.broadcast(room, payload)


async def fire_broadcast_admin(ws_manager: WSManager, payload: dict[str, Any]):
    """Broadcast a message to the admin room.

    Args:
        ws_manager: The WebSocket manager instance.
        payload: JSON-serializable dict with the message body.
    """
    await ws_manager.broadcast("admin", payload)
