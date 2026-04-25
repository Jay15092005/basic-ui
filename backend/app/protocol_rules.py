from __future__ import annotations

from .schemas import ProtocolHint


def evaluate_protocol_hints(last_transcript: str | None) -> list[ProtocolHint]:
    """
    Placeholder rules for ROT protocol adherence.
    Phase 1 uses simple keyword checks only.
    """
    if not last_transcript:
        return [
            ProtocolHint(level="warn", message="No transcript yet. Use OVER to close transmissions."),
            ProtocolHint(level="warn", message="Use ROGER to acknowledge received messages."),
        ]

    normalized = last_transcript.upper()
    hints: list[ProtocolHint] = []

    if "OVER" not in normalized:
        hints.append(ProtocolHint(level="alert", message='Missing proword "OVER" in latest transmission.'))
    else:
        hints.append(ProtocolHint(level="ok", message='Proword "OVER" detected.'))

    if "ROGER" not in normalized:
        hints.append(ProtocolHint(level="warn", message='No "ROGER" acknowledgment detected yet.'))
    else:
        hints.append(ProtocolHint(level="ok", message='Proword "ROGER" detected.'))

    return hints
