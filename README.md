# ROT Terminal MVP

Phase-1 Radio Operator Terminal (ROT) implementation using:

- `frontend`: React + Vite + Tailwind + Framer Motion + Zustand
- `backend`: FastAPI (single source of truth)
- FGCom integration over UDP (`127.0.0.1:16661`)
- Mumble + FGCom plugin for voice/radio transport (public server for now)

## Architecture

```mermaid
flowchart LR
  UI["React ROT UI"] <-->|"REST + WebSocket"| API["FastAPI backend"]
  API -->|"UDP 16661"| FGCom["FGCom plugin"]
  FGCom --> Mumble["Mumble client"]
  Mumble -->|"voice"| PublicServer["Public Mumble server"]
```

## macOS Apple Silicon Setup

### 1) Start Mumble + FGCom plugin

- Open Mumble
- Ensure FGCom plugin is installed and enabled
- Connect to your temporary public Mumble server
- Join your FGCom-enabled channel/network

### 2) Start backend

```bash
cd ~/Downloads/All_Coding_Program/GITHUB/rot-terminal/backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Quick checks:

```bash
curl http://127.0.0.1:8000/health
curl http://127.0.0.1:8000/api/state
```

### 3) Start frontend

```bash
cd ~/Downloads/All_Coding_Program/GITHUB/rot-terminal/frontend
npm install
npm run dev
```

Open: [http://localhost:5173](http://localhost:5173)

## Implemented MVP (Standard scope)

- Callsign entry + apply
- 2 Radio panels (COM1/COM2)
  - Active/Standby frequency
  - Swap
  - Volume
  - TX power
  - PTT (press/hold)
- Animated signal/SNR meter
- Net list panel
- Protocol hints panel (OVER/ROGER placeholder rules)
- Transmission log panel
- Connection status indicator

## Backend API (used by UI)

- `GET /health`
- `GET /api/state`
- `POST /api/callsign`
- `POST /api/radio/{id}/freq`
- `POST /api/radio/{id}/swap`
- `POST /api/radio/{id}/volume`
- `POST /api/radio/{id}/power`
- `POST /api/radio/{id}/ptt`
- `GET /api/logs`
- WebSocket: `GET /ws/state`

## FGCom UDP format notes

Backend emits core fields based on plugin spec, including:

- `CALLSIGN`, `LAT`, `LON`, `HGT`
- `COM1_FRQ`, `COM1_VLT`, `COM1_PBT`, `COM1_SRV`, `COM1_PTT`, `COM1_VOL`, `COM1_PWR`
- `COM2_FRQ`, `COM2_VLT`, `COM2_PBT`, `COM2_SRV`, `COM2_PTT`, `COM2_VOL`, `COM2_PWR`

Reference spec:
- `~/Downloads/All_Coding_Program/GITHUB/fgcom-mumble/client/plugin.spec.md`

## Public-server verification checklist (manual)

1. In UI, set COM1 active frequency to `910.0000`.
2. Hold PTT and speak, then release.
3. Check:
   - Mumble transmit indicator reacts
   - TX log updates (`ptt_start`, `ptt_stop`, summary)
   - FGCom echo behavior on `910.0000` is heard (if server bot is available)
4. Switch to mission frequency and validate second radio similarly.

## Notes

- Backend is intentionally in-memory for MVP.
- Whisper, EW/terrain simulation, and installer packaging are intentionally deferred.
