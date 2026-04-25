import { motion } from 'framer-motion'

interface TransmissionStageProps {
  transmitting: boolean
}

function AntennaIcon() {
  return (
    <svg viewBox="0 0 120 190" className="h-48 w-24" fill="none" strokeWidth="4">
      <path d="M18 178 L58 26 L98 178" stroke="#1f56c2" />
      <line x1="32" y1="138" x2="84" y2="138" stroke="#1f56c2" />
      <circle cx="58" cy="26" r="4" fill="#1f56c2" />
      <motion.circle
        cx="58"
        cy="26"
        r="11"
        stroke="#65f587"
        strokeOpacity="0.8"
        animate={{ scale: [1, 1.35], opacity: [0.9, 0.05] }}
        transition={{ duration: 1.2, repeat: Infinity, ease: 'easeOut' }}
      />
      <motion.circle
        cx="58"
        cy="26"
        r="18"
        stroke="#65f587"
        strokeOpacity="0.7"
        animate={{ scale: [1, 1.5], opacity: [0.8, 0.02] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: 'easeOut', delay: 0.25 }}
      />
      <motion.circle
        cx="58"
        cy="26"
        r="24"
        stroke="#65f587"
        strokeOpacity="0.6"
        animate={{ scale: [1, 1.65], opacity: [0.75, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut', delay: 0.35 }}
      />
    </svg>
  )
}

export function TransmissionStage({ transmitting }: TransmissionStageProps) {
  return (
    <section className="h-full border border-slate-300 bg-[#f7f9fb] px-3 py-2">
      <div className="mb-2 flex items-center justify-between border-b border-slate-300 pb-2">
        <h2 className="text-base font-semibold tracking-wide text-slate-700">Transmission Monitor</h2>
        <div className="flex items-center gap-4 text-xs text-slate-500">
          <span>RF Signal</span>
          <span className={transmitting ? 'text-[#9b3640] font-semibold' : ''}>{transmitting ? 'LIVE' : 'IDLE'}</span>
        </div>
      </div>

      <div className="relative mt-2 h-[300px] w-full overflow-hidden rounded-md border border-slate-300 bg-[#556ea4]">
        <div className="absolute bottom-0 left-5">
          <AntennaIcon />
        </div>
        <div className="absolute bottom-0 right-5 scale-x-[-1]">
          <AntennaIcon />
        </div>

        <svg viewBox="0 0 1000 300" className="absolute inset-0 h-full w-full">
          {transmitting ? (
            <motion.path
              d="M54 136 C136 136, 152 126, 212 132 C272 138, 292 126, 356 132 C420 138, 438 120, 502 126 C566 132, 586 116, 646 122 C714 130, 736 108, 798 114 C860 122, 878 102, 946 108"
              fill="none"
              stroke="#67f08a"
              strokeWidth="5"
              strokeLinecap="round"
              animate={{ pathLength: [0.12, 1], opacity: [0.82, 1, 0.86] }}
              transition={{ duration: 1.15, repeat: Infinity, ease: 'linear' }}
            />
          ) : (
            <path d="M54 136 L946 136" fill="none" stroke="#67f08a" strokeOpacity="0.78" strokeWidth="4" strokeLinecap="round" />
          )}
          <circle cx="54" cy="136" r="3" fill="#67f08a" />
          <circle cx="946" cy="136" r="3" fill="#67f08a" />
        </svg>

        {transmitting && (
          <motion.div
            className="absolute inset-y-0 w-24 bg-[linear-gradient(90deg,transparent,rgba(103,240,138,0.28),transparent)]"
            animate={{ x: ['-120px', '100%'] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
          />
        )}

        <div className="absolute bottom-2 right-3 text-xs font-medium text-[#d6ffe1]">{transmitting ? 'TRANSMITTING' : 'IDLE LINE'}</div>
      </div>
    </section>
  )
}
