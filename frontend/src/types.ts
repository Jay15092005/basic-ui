export type ProtocolHintLevel = 'ok' | 'warn' | 'alert'
export type RadioId = 1 | 2
export type TxLogEvent = 'ptt_start' | 'ptt_stop' | 'tx_summary'

export interface RadioState {
  id: RadioId
  active_freq: string
  standby_freq: string
  volume: number
  tx_power: number
  ptt_pressed: boolean
  is_on: boolean
  snr_db: number
  signal_quality: number
}

export interface NetChannel {
  name: string
  active: boolean
}

export interface ProtocolHint {
  level: ProtocolHintLevel
  message: string
}

export interface TxLogEntry {
  id: string
  timestamp: string
  callsign: string
  radio_id: RadioId
  frequency: string
  event: TxLogEvent
  duration_ms: number | null
}

export interface ROTState {
  connected: boolean
  callsign: string
  lat: number
  lon: number
  hgt: number
  radios: RadioState[]
  nets: NetChannel[]
  protocol_hints: ProtocolHint[]
  logs: TxLogEntry[]
}
