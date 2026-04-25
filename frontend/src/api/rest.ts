import type { ROTState, RadioId } from '../types'

const API_BASE = import.meta.env.VITE_API_BASE ?? 'http://localhost:8000'

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
    ...init,
  })
  if (!res.ok) {
    throw new Error(`Request failed: ${res.status} ${res.statusText}`)
  }
  return (await res.json()) as T
}

export const restApi = {
  getState: () => request<ROTState>('/api/state'),
  updateCallsign: (callsign: string) =>
    request<ROTState>('/api/callsign', {
      method: 'POST',
      body: JSON.stringify({ callsign }),
    }),
  updateFrequency: (radioId: RadioId, active?: string, standby?: string) =>
    request<ROTState>(`/api/radio/${radioId}/freq`, {
      method: 'POST',
      body: JSON.stringify({ active, standby }),
    }),
  swapFrequency: (radioId: RadioId) =>
    request<ROTState>(`/api/radio/${radioId}/swap`, {
      method: 'POST',
    }),
  updateVolume: (radioId: RadioId, volume: number) =>
    request<ROTState>(`/api/radio/${radioId}/volume`, {
      method: 'POST',
      body: JSON.stringify({ volume }),
    }),
  updateTxPower: (radioId: RadioId, tx_power: number) =>
    request<ROTState>(`/api/radio/${radioId}/power`, {
      method: 'POST',
      body: JSON.stringify({ tx_power }),
    }),
  setPTT: (radioId: RadioId, pressed: boolean) =>
    request<ROTState>(`/api/radio/${radioId}/ptt`, {
      method: 'POST',
      body: JSON.stringify({ pressed }),
    }),
}
