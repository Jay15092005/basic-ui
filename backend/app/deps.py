from __future__ import annotations

from .state import AppStateStore

store = AppStateStore()


def get_store() -> AppStateStore:
    return store
