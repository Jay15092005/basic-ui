import type { NetChannel } from '../types'

interface NetListProps {
  nets: NetChannel[]
}

export function NetList({ nets }: NetListProps) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4">
      <h3 className="mb-3 text-sm font-semibold text-slate-800">Net List</h3>
      <div className="space-y-2">
        {nets.map((net) => (
          <div
            key={net.name}
            className={`rounded-md border px-3 py-2 text-sm ${
              net.active
                ? 'border-blue-400 bg-blue-50 text-blue-800'
                : 'border-slate-200 bg-slate-50 text-slate-700'
            }`}
          >
            {net.name}
          </div>
        ))}
      </div>
    </section>
  )
}
