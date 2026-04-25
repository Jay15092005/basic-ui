import { useEffect, useMemo, useState } from 'react'

import { connectStateSocket } from './api/ws'
import { RadioPanel } from './components/RadioPanel'
import { TransmissionStage } from './components/TransmissionStage'
import { useRotStore } from './store/useRotStore'

function App() {
  const { state, loading, error, bootstrap, setState, updateCallsign, updateFrequency, swapFrequency, updateVolume, updateTxPower, setPTT } =
    useRotStore()
  const [selectedRadioId, setSelectedRadioId] = useState<1 | 2>(1)
  const [localCallsign, setLocalCallsign] = useState('')

  useEffect(() => {
    void bootstrap()
    const disconnect = connectStateSocket(setState, (wsError) => console.error(wsError.message))
    return () => disconnect()
  }, [bootstrap, setState])

  const selectedRadio = useMemo(
    () => state?.radios.find((r) => r.id === selectedRadioId) ?? state?.radios[0],
    [state, selectedRadioId],
  )
  const transmitting = state?.radios.some((r) => r.ptt_pressed) ?? false

  useEffect(() => {
    if (state?.callsign) {
      setLocalCallsign(state.callsign)
    }
  }, [state])

  if (loading) {
    return <main className="p-6 text-slate-700">Loading ROT terminal...</main>
  }
  if (error || !state || !selectedRadio) {
    return <main className="p-6 text-rose-600">Failed to load state: {error ?? 'Unknown error'}</main>
  }

  return (
    <main className="min-h-screen bg-slate-100 p-4 text-slate-800 md:p-6">
      <div className="mx-auto grid max-w-[1480px] grid-cols-1 gap-5 md:grid-cols-[320px_minmax(0,1fr)]">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h1 className="mb-5 text-center text-3xl font-bold tracking-tight text-slate-800">RF Simulator</h1>

          <div className="mb-4 grid grid-cols-[1fr_auto] gap-2">
            <input
              value={localCallsign}
              onChange={(e) => setLocalCallsign(e.target.value.toUpperCase())}
              className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800"
            />
            <button
              onClick={() => updateCallsign(localCallsign)}
              className="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500"
            >
              Apply
            </button>
          </div>

          <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-slate-500">Radio Channel</label>
          <select
            value={selectedRadio.id}
            onChange={(e) => setSelectedRadioId(Number(e.target.value) as 1 | 2)}
            className="mb-4 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700"
          >
            <option value={1}>COM1</option>
            <option value={2}>COM2</option>
          </select>

          <RadioPanel
            radio={selectedRadio}
            onFreqUpdate={(active, standby) => updateFrequency(selectedRadio.id, active, standby)}
            onSwap={() => swapFrequency(selectedRadio.id)}
            onVolume={(volume) => updateVolume(selectedRadio.id, volume)}
            onPower={(power) => updateTxPower(selectedRadio.id, power)}
            onPTT={(pressed) => setPTT(selectedRadio.id, pressed)}
          />
        </section>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <TransmissionStage transmitting={transmitting} />
        </div>
      </div>
    </main>
  )
}

export default App
