from __future__ import annotations

import asyncio
from datetime import datetime, timezone
from uuid import uuid4

from .protocol_rules import evaluate_protocol_hints
from .schemas import NetChannel, ProtocolHint, ROTState, RadioId, RadioState, TxLogEntry


class AppStateStore:
    def __init__(self) -> None:
        self._lock = asyncio.Lock()
        self._last_transcript: str | None = None
        self._ptt_started_at: dict[RadioId, datetime | None] = {1: None, 2: None}
        self._state = ROTState(
            connected=False,
            callsign="ROTO1",
            lat=28.7041,
            lon=77.1025,
            hgt=800.0,
            radios=[
                RadioState(
                    id=1,
                    active_freq="910.0000",
                    standby_freq="123.4500",
                    volume=1.0,
                    tx_power=10.0,
                    ptt_pressed=False,
                    is_on=True,
                    snr_db=22.0,
                    signal_quality=0.8,
                ),
                RadioState(
                    id=2,
                    active_freq="121.5000",
                    standby_freq="130.4300",
                    volume=1.0,
                    tx_power=10.0,
                    ptt_pressed=False,
                    is_on=True,
                    snr_db=18.0,
                    signal_quality=0.7,
                ),
            ],
            nets=[
                NetChannel(name="Net Alpha", active=True),
                NetChannel(name="Net Bravo", active=False),
                NetChannel(name="Net Charlie", active=False),
            ],
            protocol_hints=[
                ProtocolHint(level="warn", message='Use "OVER" before releasing PTT.'),
                ProtocolHint(level="warn", message='Use "ROGER" for acknowledgments.'),
            ],
            logs=[],
        )

    async def get_state(self) -> ROTState:
        async with self._lock:
            return self._state.model_copy(deep=True)

    async def set_connected(self, connected: bool) -> ROTState:
        async with self._lock:
            self._state.connected = connected
            return self._state.model_copy(deep=True)

    async def update_callsign(self, callsign: str) -> ROTState:
        async with self._lock:
            self._state.callsign = callsign.strip().upper()
            return self._state.model_copy(deep=True)

    async def update_frequency(self, radio_id: RadioId, active: str | None, standby: str | None) -> ROTState:
        async with self._lock:
            radio = self._radio(radio_id)
            if active is not None:
                radio.active_freq = active.strip()
            if standby is not None:
                radio.standby_freq = standby.strip()
            return self._state.model_copy(deep=True)

    async def swap_frequency(self, radio_id: RadioId) -> ROTState:
        async with self._lock:
            radio = self._radio(radio_id)
            radio.active_freq, radio.standby_freq = radio.standby_freq, radio.active_freq
            return self._state.model_copy(deep=True)

    async def update_volume(self, radio_id: RadioId, volume: float) -> ROTState:
        async with self._lock:
            self._radio(radio_id).volume = volume
            return self._state.model_copy(deep=True)

    async def update_tx_power(self, radio_id: RadioId, tx_power: float) -> ROTState:
        async with self._lock:
            self._radio(radio_id).tx_power = tx_power
            return self._state.model_copy(deep=True)

    async def set_ptt(self, radio_id: RadioId, pressed: bool) -> ROTState:
        async with self._lock:
            now = datetime.now(tz=timezone.utc)
            radio = self._radio(radio_id)
            if radio.ptt_pressed == pressed:
                return self._state.model_copy(deep=True)

            radio.ptt_pressed = pressed
            if pressed:
                self._ptt_started_at[radio_id] = now
                self._add_log(radio_id, "ptt_start")
            else:
                started = self._ptt_started_at.get(radio_id)
                duration_ms = int((now - started).total_seconds() * 1000) if started else None
                self._add_log(radio_id, "ptt_stop")
                self._add_log(radio_id, "tx_summary", duration_ms)
                self._ptt_started_at[radio_id] = None

            return self._state.model_copy(deep=True)

    async def update_signal_metrics(self) -> ROTState:
        """
        Lightweight, deterministic animation-like drift for MVP.
        """
        async with self._lock:
            for radio in self._state.radios:
                if radio.ptt_pressed:
                    radio.snr_db = max(6.0, radio.snr_db - 0.4)
                else:
                    radio.snr_db = min(30.0, radio.snr_db + 0.2)
                radio.signal_quality = round(max(0.0, min(1.0, radio.snr_db / 30.0)), 2)
            return self._state.model_copy(deep=True)

    async def update_protocol_hints(self, transcript: str | None = None) -> ROTState:
        async with self._lock:
            if transcript is not None:
                self._last_transcript = transcript
            self._state.protocol_hints = evaluate_protocol_hints(self._last_transcript)
            return self._state.model_copy(deep=True)

    def _radio(self, radio_id: RadioId) -> RadioState:
        for radio in self._state.radios:
            if radio.id == radio_id:
                return radio
        raise ValueError(f"Unknown radio id: {radio_id}")

    def _add_log(self, radio_id: RadioId, event: str, duration_ms: int | None = None) -> None:
        radio = self._radio(radio_id)
        self._state.logs.insert(
            0,
            TxLogEntry(
                id=str(uuid4()),
                timestamp=datetime.now(tz=timezone.utc),
                callsign=self._state.callsign,
                radio_id=radio_id,
                frequency=radio.active_freq,
                event=event,  # type: ignore[arg-type]
                duration_ms=duration_ms,
            ),
        )
        self._state.logs = self._state.logs[:200]
