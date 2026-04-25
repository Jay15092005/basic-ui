from __future__ import annotations

import socket
from dataclasses import dataclass

from .schemas import ROTState


@dataclass
class FGComConfig:
    host: str = "127.0.0.1"
    port: int = 16661


class FGComUDPClient:
    def __init__(self, config: FGComConfig | None = None) -> None:
        self.config = config or FGComConfig()
        self._socket = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)

    def close(self) -> None:
        self._socket.close()

    def send_state(self, state: ROTState) -> None:
        payload = self._encode_state(state)
        self._socket.sendto(payload.encode("ascii", errors="ignore"), (self.config.host, self.config.port))

    def _encode_state(self, state: ROTState) -> str:
        radio1 = state.radios[0]
        radio2 = state.radios[1]
        fields = [
            f"CALLSIGN={state.callsign}",
            f"LAT={state.lat:.6f}",
            f"LON={state.lon:.6f}",
            f"HGT={state.hgt:.1f}",
            f"COM1_FRQ={radio1.active_freq}",
            f"COM1_VLT={'12' if radio1.is_on else '0'}",
            f"COM1_PBT={'1' if radio1.is_on else '0'}",
            "COM1_SRV=1",
            f"COM1_PTT={'1' if radio1.ptt_pressed else '0'}",
            f"COM1_VOL={radio1.volume:.2f}",
            f"COM1_PWR={radio1.tx_power:.1f}",
            f"COM2_FRQ={radio2.active_freq}",
            f"COM2_VLT={'12' if radio2.is_on else '0'}",
            f"COM2_PBT={'1' if radio2.is_on else '0'}",
            "COM2_SRV=1",
            f"COM2_PTT={'1' if radio2.ptt_pressed else '0'}",
            f"COM2_VOL={radio2.volume:.2f}",
            f"COM2_PWR={radio2.tx_power:.1f}",
        ]
        return ",".join(fields)
