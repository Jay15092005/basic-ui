from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException

from .deps import get_store
from .schemas import CallsignUpdate, FrequencyUpdate, PTTUpdate, PowerUpdate, ROTState, VolumeUpdate
from .state import AppStateStore

router = APIRouter(prefix="/api", tags=["radio"])


def _validate_radio_id(radio_id: int) -> int:
    if radio_id not in (1, 2):
        raise HTTPException(status_code=400, detail="radio_id must be 1 or 2")
    return radio_id


@router.get("/state", response_model=ROTState)
async def get_state(store: AppStateStore = Depends(get_store)) -> ROTState:
    return await store.get_state()


@router.post("/callsign", response_model=ROTState)
async def set_callsign(payload: CallsignUpdate, store: AppStateStore = Depends(get_store)) -> ROTState:
    return await store.update_callsign(payload.callsign)


@router.post("/radio/{radio_id}/freq", response_model=ROTState)
async def set_frequency(radio_id: int, payload: FrequencyUpdate, store: AppStateStore = Depends(get_store)) -> ROTState:
    rid = _validate_radio_id(radio_id)
    return await store.update_frequency(rid, payload.active, payload.standby)


@router.post("/radio/{radio_id}/swap", response_model=ROTState)
async def swap_frequency(radio_id: int, store: AppStateStore = Depends(get_store)) -> ROTState:
    rid = _validate_radio_id(radio_id)
    return await store.swap_frequency(rid)


@router.post("/radio/{radio_id}/volume", response_model=ROTState)
async def set_volume(radio_id: int, payload: VolumeUpdate, store: AppStateStore = Depends(get_store)) -> ROTState:
    rid = _validate_radio_id(radio_id)
    return await store.update_volume(rid, payload.volume)


@router.post("/radio/{radio_id}/power", response_model=ROTState)
async def set_power(radio_id: int, payload: PowerUpdate, store: AppStateStore = Depends(get_store)) -> ROTState:
    rid = _validate_radio_id(radio_id)
    return await store.update_tx_power(rid, payload.tx_power)


@router.post("/radio/{radio_id}/ptt", response_model=ROTState)
async def set_ptt(radio_id: int, payload: PTTUpdate, store: AppStateStore = Depends(get_store)) -> ROTState:
    rid = _validate_radio_id(radio_id)
    return await store.set_ptt(rid, payload.pressed)
