from __future__ import annotations

from datetime import datetime
from typing import Literal

from pydantic import BaseModel, Field


RadioId = Literal[1, 2]


class FrequencyUpdate(BaseModel):
    active: str | None = None
    standby: str | None = None


class VolumeUpdate(BaseModel):
    volume: float = Field(ge=0.0, le=1.0)


class PowerUpdate(BaseModel):
    tx_power: float = Field(ge=0.0, le=1000.0)


class PTTUpdate(BaseModel):
    pressed: bool


class CallsignUpdate(BaseModel):
    callsign: str = Field(min_length=1, max_length=32)


class RadioState(BaseModel):
    id: RadioId
    active_freq: str
    standby_freq: str
    volume: float
    tx_power: float
    ptt_pressed: bool
    is_on: bool
    snr_db: float
    signal_quality: float


class NetChannel(BaseModel):
    name: str
    active: bool = False


class ProtocolHint(BaseModel):
    level: Literal["ok", "warn", "alert"]
    message: str


class TxLogEntry(BaseModel):
    id: str
    timestamp: datetime
    callsign: str
    radio_id: RadioId
    frequency: str
    event: Literal["ptt_start", "ptt_stop", "tx_summary"]
    duration_ms: int | None = None


class ROTState(BaseModel):
    connected: bool
    callsign: str
    lat: float
    lon: float
    hgt: float
    radios: list[RadioState]
    nets: list[NetChannel]
    protocol_hints: list[ProtocolHint]
    logs: list[TxLogEntry]
