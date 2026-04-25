import type { ROTState } from '../types'

const wsBase = (import.meta.env.VITE_WS_BASE ?? 'ws://localhost:8000').replace(/\/$/, '')

export function connectStateSocket(onState: (next: ROTState) => void, onError?: (error: Error) => void): () => void {
  const socket = new WebSocket(`${wsBase}/ws/state`)

  socket.onmessage = (event) => {
    try {
      const parsed = JSON.parse(event.data) as ROTState
      onState(parsed)
    } catch {
      // Ignore malformed packets in MVP.
    }
  }

  socket.onerror = () => onError?.(new Error('WebSocket connection error'))
  socket.onopen = () => {
    socket.send('subscribe')
  }

  const heartbeat = window.setInterval(() => {
    if (socket.readyState === WebSocket.OPEN) {
      socket.send('ping')
    }
  }, 7000)

  return () => {
    window.clearInterval(heartbeat)
    socket.close()
  }
}
