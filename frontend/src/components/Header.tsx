import { useState } from 'react'
import { motion } from 'framer-motion'

interface HeaderProps {
  callsign: string
  connected: boolean
  onCallsignChange: (callsign: string) => Promise<void>
}

export function Header({ callsign, connected, onCallsignChange }: HeaderProps) {
  const [nextCallsign, setNextCallsign] = useState(callsign)

  return (
    <header className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold tracking-wide text-slate-800">PDS-37 Radio Operator Terminal</h1>
        <motion.div
          animate={{ opacity: connected ? 1 : 0.5 }}
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            connected ? 'bg-green-100 text-green-700' : 'bg-rose-100 text-rose-700'
          }`}
        >
          {connected ? 'CONNECTED' : 'DISCONNECTED'}
        </motion.div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <label className="text-sm text-slate-600">Callsign</label>
        <input
          value={nextCallsign}
          onChange={(e) => setNextCallsign(e.target.value.toUpperCase())}
          className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-blue-500"
        />
        <button
          onClick={() => onCallsignChange(nextCallsign)}
          className="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-500"
        >
          Apply
        </button>
      </div>
    </header>
  )
}
