#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
BACKEND_DIR="$ROOT_DIR/backend"
FRONTEND_DIR="$ROOT_DIR/frontend"

BACKEND_PORT="${BACKEND_PORT:-8000}"
FRONTEND_PORT="${FRONTEND_PORT:-5173}"

kill_port() {
  local port="$1"
  local pids
  pids="$(lsof -ti tcp:"$port" || true)"
  if [[ -n "$pids" ]]; then
    echo "Killing process(es) on port $port: $pids"
    kill -9 $pids || true
  else
    echo "No process found on port $port"
  fi
}

cleanup() {
  echo ""
  echo "Stopping ROT services..."
  if [[ -n "${BACKEND_PID:-}" ]]; then
    kill "$BACKEND_PID" 2>/dev/null || true
  fi
  if [[ -n "${FRONTEND_PID:-}" ]]; then
    kill "$FRONTEND_PID" 2>/dev/null || true
  fi
}

trap cleanup EXIT INT TERM

echo "=== ROT launcher ==="
kill_port "$BACKEND_PORT"
kill_port "$FRONTEND_PORT"

echo "Starting backend on :$BACKEND_PORT ..."
cd "$BACKEND_DIR"
if [[ ! -d ".venv" ]]; then
  python3 -m venv .venv
fi
source .venv/bin/activate
pip install -r requirements.txt >/dev/null
uvicorn app.main:app --reload --port "$BACKEND_PORT" > "$ROOT_DIR/scripts/backend.log" 2>&1 &
BACKEND_PID=$!
echo "Backend PID: $BACKEND_PID (log: scripts/backend.log)"

echo "Starting frontend on :$FRONTEND_PORT ..."
cd "$FRONTEND_DIR"
npm install >/dev/null
npm run dev -- --host --port "$FRONTEND_PORT" > "$ROOT_DIR/scripts/frontend.log" 2>&1 &
FRONTEND_PID=$!
echo "Frontend PID: $FRONTEND_PID (log: scripts/frontend.log)"

echo ""
echo "ROT is starting..."
echo "Frontend URL: http://localhost:$FRONTEND_PORT"
echo "Backend URL : http://localhost:$BACKEND_PORT"
echo ""
echo "Press Ctrl+C to stop both services."

wait
