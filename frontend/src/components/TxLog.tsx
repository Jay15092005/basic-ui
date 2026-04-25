import type { TxLogEntry } from '../types'

interface TxLogProps {
  logs: TxLogEntry[]
}

function formatEvent(entry: TxLogEntry): string {
  switch (entry.event) {
    case 'ptt_start':
      return `${entry.callsign} started TX on COM${entry.radio_id} @ ${entry.frequency}`
    case 'ptt_stop':
      return `${entry.callsign} stopped TX on COM${entry.radio_id}`
    case 'tx_summary':
      return `${entry.callsign} TX summary ${entry.duration_ms ?? 0}ms`
    default:
      return entry.event
  }
}

export function TxLog({ logs }: TxLogProps) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4">
      <h3 className="mb-3 text-sm font-semibold text-slate-800">Transmission Log</h3>
      <div className="max-h-64 space-y-2 overflow-auto pr-1">
        {logs.length === 0 ? (
          <p className="text-sm text-slate-500">No transmissions yet.</p>
        ) : (
          logs.map((entry) => (
            <div key={entry.id} className="rounded-md border border-slate-200 bg-slate-50 px-3 py-2">
              <p className="text-xs text-slate-500">{new Date(entry.timestamp).toLocaleTimeString()}</p>
              <p className="text-sm text-slate-800">{formatEvent(entry)}</p>
            </div>
          ))
        )}
      </div>
    </section>
  )
}
