import { motion } from 'framer-motion'

interface SignalMeterProps {
  snrDb: number
  quality: number
}

export function SignalMeter({ snrDb, quality }: SignalMeterProps) {
  const bars = 8
  const activeBars = Math.round(quality * bars)

  return (
    <div className="space-y-2 rounded-md border border-slate-200 bg-slate-50 p-3">
      <div className="flex items-center justify-between text-xs text-slate-600">
        <span>Signal</span>
        <span>{snrDb.toFixed(1)} dB</span>
      </div>
      <div className="flex gap-1">
        {Array.from({ length: bars }).map((_, index) => {
          const active = index < activeBars
          return (
            <motion.div
              key={index}
              className={`h-5 flex-1 rounded-sm ${active ? 'bg-blue-500' : 'bg-slate-300'}`}
              animate={{ opacity: active ? [0.5, 1, 0.7] : 0.35 }}
              transition={{ duration: 1, repeat: Infinity, delay: index * 0.05 }}
            />
          )
        })}
      </div>
    </div>
  )
}
