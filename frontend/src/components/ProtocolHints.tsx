import type { ProtocolHint } from '../types'

interface ProtocolHintsProps {
  hints: ProtocolHint[]
}

export function ProtocolHints({ hints }: ProtocolHintsProps) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4">
      <h3 className="mb-3 text-sm font-semibold text-slate-800">Protocol Hints</h3>
      <div className="space-y-2">
        {hints.map((hint, idx) => {
          const tone =
            hint.level === 'ok'
              ? 'border-green-200 bg-green-50 text-green-700'
              : hint.level === 'warn'
                ? 'border-amber-200 bg-amber-50 text-amber-700'
                : 'border-rose-200 bg-rose-50 text-rose-700'
          return (
            <div key={`${hint.message}-${idx}`} className={`rounded-md border px-3 py-2 text-sm ${tone}`}>
              {hint.message}
            </div>
          )
        })}
      </div>
    </section>
  )
}
