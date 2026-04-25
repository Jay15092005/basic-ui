import { useState } from 'react'
import { motion } from 'framer-motion'

import { SignalMeter } from './SignalMeter'
import type { RadioState } from '../types'

interface RadioPanelProps {
  radio: RadioState
  onFreqUpdate: (active?: string, standby?: string) => Promise<void>
  onSwap: () => Promise<void>
  onVolume: (volume: number) => Promise<void>
  onPower: (power: number) => Promise<void>
  onPTT: (pressed: boolean) => Promise<void>
}

export function RadioPanel({ radio, onFreqUpdate, onSwap, onVolume, onPower, onPTT }: RadioPanelProps) {
  const [activeFreq, setActiveFreq] = useState(radio.active_freq)
  const [standbyFreq, setStandbyFreq] = useState(radio.standby_freq)

  return (
    <div className="space-y-3">
      <label className="block text-xs font-medium uppercase tracking-wide text-slate-500">Active Frequency</label>
      <input
        value={activeFreq}
        onChange={(e) => setActiveFreq(e.target.value)}
        onBlur={() => onFreqUpdate(activeFreq, undefined)}
        className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-lg text-slate-700 focus:border-blue-500 focus:outline-none"
      />

      <div className="flex justify-center">
        <button onClick={onSwap} className="rounded-md border border-slate-300 bg-slate-100 px-5 py-2 text-sm text-slate-700 hover:bg-slate-200">
          {'<->'}
        </button>
      </div>

      <label className="block text-xs font-medium uppercase tracking-wide text-slate-500">Standby Frequency</label>
      <input
        value={standbyFreq}
        onChange={(e) => setStandbyFreq(e.target.value)}
        onBlur={() => onFreqUpdate(undefined, standbyFreq)}
        className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-lg text-slate-700 focus:border-blue-500 focus:outline-none"
      />

      <label className="block text-sm text-slate-600">
        Volume {(radio.volume * 100).toFixed(0)}%
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={radio.volume}
          onChange={(e) => onVolume(Number(e.target.value))}
          className="mt-1 w-full accent-blue-500"
        />
      </label>

      <label className="block text-sm text-slate-600">
        TX Power {radio.tx_power.toFixed(1)}W
        <input
          type="range"
          min={0}
          max={25}
          step={0.5}
          value={radio.tx_power}
          onChange={(e) => onPower(Number(e.target.value))}
          className="mt-1 w-full accent-blue-500"
        />
      </label>

      <SignalMeter snrDb={radio.snr_db} quality={radio.signal_quality} />

      <motion.button
        onMouseDown={() => onPTT(true)}
        onMouseUp={() => onPTT(false)}
        onMouseLeave={() => onPTT(false)}
        onTouchStart={() => onPTT(true)}
        onTouchEnd={() => onPTT(false)}
        animate={{ scale: radio.ptt_pressed ? [1, 1.02, 1] : 1 }}
        transition={{ repeat: radio.ptt_pressed ? Infinity : 0, duration: 0.8 }}
        className={`w-full rounded-md px-4 py-3 text-sm font-bold ${
          radio.ptt_pressed ? 'bg-rose-600 text-white' : 'bg-blue-600 text-white hover:bg-blue-500'
        }`}
      >
        PTT
      </motion.button>
    </div>
  )
}
