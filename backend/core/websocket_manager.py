"""
WebSocket manager — handles WebSocket connections and room-based broadcasting.

Usage:
    manager = WSManager()
    await manager.connect(websocket, "pedido_42")
    await manager.broadcast("pedido_42", {"event": "status_update", ...})
    manager.disconnect(websocket)
"""
from typing import Dict, Set, Any
from fastapi import WebSocket


class WSManager:
    """Manages WebSocket connections grouped by room.

    Each client can belong to one or more rooms (identified by string keys).
    Broadcasts send a message to all connected clients in a given room.
    """

    def __init__(self):
        self._rooms: Dict[str, Set[WebSocket]] = {}
        self._client_rooms: Dict[WebSocket, Set[str]] = {}

    async def connect(self, websocket: WebSocket, room: str):
        """Accept a WebSocket connection and add it to the specified room."""
        await websocket.accept()

        if room not in self._rooms:
            self._rooms[room] = set()
        self._rooms[room].add(websocket)

        if websocket not in self._client_rooms:
            self._client_rooms[websocket] = set()
        self._client_rooms[websocket].add(room)

    def disconnect(self, websocket: WebSocket):
        """Remove a WebSocket from all rooms it belongs to."""
        rooms = self._client_rooms.pop(websocket, set())
        for room in rooms:
            if room in self._rooms:
                self._rooms[room].discard(websocket)
                if not self._rooms[room]:
                    del self._rooms[room]

    async def broadcast(self, room: str, message: Any):
        """Send a JSON-serializable message to all clients in a room."""
        sockets = self._rooms.get(room, set())
        disconnected: list[WebSocket] = []
        for ws in sockets:
            try:
                await ws.send_json(message)
            except Exception:
                disconnected.append(ws)
        for ws in disconnected:
            self.disconnect(ws)
