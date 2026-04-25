from __future__ import annotations

import asyncio
from contextlib import suppress

from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware

from .deps import get_store
from .fgcom_client import FGComUDPClient
from .routes_logs import router as logs_router
from .routes_radio import router as radio_router

app = FastAPI(title="ROT Terminal Backend", version="0.1.0")
app.include_router(radio_router)
app.include_router(logs_router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

fgcom_client = FGComUDPClient()
ws_clients: set[WebSocket] = set()


async def _broadcast_state() -> None:
    store = get_store()
    while True:
        state = await store.update_signal_metrics()
        state = await store.update_protocol_hints()

        # Push authoritative state to FGCom plugin via UDP.
        with suppress(Exception):
            fgcom_client.send_state(state)

        if ws_clients:
            payload = state.model_dump(mode="json")
            dead_clients: list[WebSocket] = []
            for client in ws_clients:
                try:
                    await client.send_json(payload)
                except Exception:
                    dead_clients.append(client)
            for dead in dead_clients:
                ws_clients.discard(dead)

        await asyncio.sleep(0.25)


@app.on_event("startup")
async def on_startup() -> None:
    store = get_store()
    await store.set_connected(True)
    app.state.broadcast_task = asyncio.create_task(_broadcast_state())


@app.on_event("shutdown")
async def on_shutdown() -> None:
    task: asyncio.Task | None = getattr(app.state, "broadcast_task", None)
    if task:
        task.cancel()
        with suppress(asyncio.CancelledError):
            await task
    fgcom_client.close()


@app.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok"}


@app.websocket("/ws/state")
async def websocket_state(websocket: WebSocket) -> None:
    await websocket.accept()
    ws_clients.add(websocket)
    store = get_store()
    try:
        await websocket.send_json((await store.get_state()).model_dump(mode="json"))
        while True:
            # Keep socket alive and allow future inbound control messages.
            await websocket.receive_text()
    except WebSocketDisconnect:
        ws_clients.discard(websocket)
    except Exception:
        ws_clients.discard(websocket)
