from __future__ import annotations

from fastapi import APIRouter, Depends

from .deps import get_store
from .schemas import TxLogEntry
from .state import AppStateStore

router = APIRouter(prefix="/api", tags=["logs"])


@router.get("/logs", response_model=list[TxLogEntry])
async def get_logs(store: AppStateStore = Depends(get_store)) -> list[TxLogEntry]:
    state = await store.get_state()
    return state.logs
