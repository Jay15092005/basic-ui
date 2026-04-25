import { create } from 'zustand'

import { restApi } from '../api/rest'
import type { ROTState, RadioId } from '../types'

interface ROTStore {
  state: ROTState | null
  loading: boolean
  error: string | null
  setState: (state: ROTState) => void
  bootstrap: () => Promise<void>
  updateCallsign: (callsign: string) => Promise<void>
  updateFrequency: (radioId: RadioId, active?: string, standby?: string) => Promise<void>
  swapFrequency: (radioId: RadioId) => Promise<void>
  updateVolume: (radioId: RadioId, volume: number) => Promise<void>
  updateTxPower: (radioId: RadioId, txPower: number) => Promise<void>
  setPTT: (radioId: RadioId, pressed: boolean) => Promise<void>
}

export const useRotStore = create<ROTStore>((set) => ({
  state: null,
  loading: true,
  error: null,
  setState: (state) => set({ state, loading: false, error: null }),
  bootstrap: async () => {
    set({ loading: true, error: null })
    try {
      const state = await restApi.getState()
      set({ state, loading: false })
    } catch (err) {
      set({ error: (err as Error).message, loading: false })
    }
  },
  updateCallsign: async (callsign) => {
    const state = await restApi.updateCallsign(callsign)
    set({ state })
  },
  updateFrequency: async (radioId, active, standby) => {
    const state = await restApi.updateFrequency(radioId, active, standby)
    set({ state })
  },
  swapFrequency: async (radioId) => {
    const state = await restApi.swapFrequency(radioId)
    set({ state })
  },
  updateVolume: async (radioId, volume) => {
    const state = await restApi.updateVolume(radioId, volume)
    set({ state })
  },
  updateTxPower: async (radioId, txPower) => {
    const state = await restApi.updateTxPower(radioId, txPower)
    set({ state })
  },
  setPTT: async (radioId, pressed) => {
    const state = await restApi.setPTT(radioId, pressed)
    set({ state })
  },
}))
