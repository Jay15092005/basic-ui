import { useState } from 'react'

function StepPill({ index, label, subtitle }: { index: number; label: string; subtitle: string }) {
  return (
    <div className="flex items-center gap-2 rounded-md border border-[#e5e7eb] bg-white px-3 py-1.5 shadow-[0_1px_2px_rgba(15,23,42,0.05)]">
      <span className="flex h-5 w-5 items-center justify-center rounded-full border border-slate-300 text-[10px] font-semibold text-slate-600">{index}</span>
      <div>
        <p className="text-xs font-semibold text-slate-700">{label}</p>
        <p className="text-[10px] text-slate-500">{subtitle}</p>
      </div>
    </div>
  )
}

function App() {
  const [transmitting, setTransmitting] = useState(false)
  const bars = Array.from({ length: 12 })
  const tableRows = [
    ['14:34:12', 'ALPHA-1', 'BRAVO-2', '123.4500', 'FM', '00:00:08', '14.2', '6.0', '"ALPHA-1 to BRAVO-2, over."', 'OK'],
    ['14:33:49', 'BRAVO-2', 'ALPHA-1', '123.4500', 'FM', '00:00:06', '11.8', '5.0', '"ROGER, send your SITREP."', 'OK'],
    ['14:33:10', 'ALPHA-1', 'ALL', '123.4500', 'FM', '00:00:12', '9.5', '8.0', '"All stations, this is ALPHA-1."', 'OK'],
  ]

  return (
    <main className="min-h-screen bg-[#f8fafc] p-3 text-slate-800 md:p-4">
      <div className="mx-auto max-w-[1800px] rounded-lg border border-[#e5e7eb] bg-white shadow-[0_4px_18px_rgba(15,23,42,0.06)]">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e5e7eb] px-4 py-3">
          <div>
            <h1 className="text-lg font-semibold tracking-wide text-slate-800">RADIO SIMULATOR</h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <StepPill index={1} label="ROT" subtitle="Radio Operator Terminal" />
            <StepPill index={2} label="EW" subtitle="Electronic Warfare" />
            <StepPill index={3} label="PROP" subtitle="Terrain & Propagation" />
          </div>

          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1.5 text-emerald-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="font-semibold">SYSTEM ONLINE</span>
            </div>
            <span className="text-slate-500">14:35:32 UTC</span>
            <div className="text-right">
              <p className="font-semibold text-slate-700">Operator 01</p>
              <p className="text-slate-500">Callsign ALPHA-1</p>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-3 p-3 xl:grid-cols-[270px_minmax(0,1fr)_300px]">
          <aside className="space-y-3 rounded-md border border-[#e5e7eb] p-3">
            <h2 className="text-xs font-semibold tracking-wide text-slate-700">RADIO CONTROL</h2>

            <div className="space-y-1 text-xs">
              <label className="text-slate-500">CALLSIGN</label>
              <div className="grid grid-cols-[1fr_auto] gap-1">
                <input className="h-8 rounded-md border border-[#e5e7eb] px-2" defaultValue="ALPHA-1" />
                <button className="h-8 rounded-md border border-[#e5e7eb] bg-slate-100 px-2 text-slate-700">ONLINE</button>
              </div>
            </div>

            <div className="space-y-1 text-xs">
              <label className="text-slate-500">CHANNEL / NET</label>
              <select className="h-8 w-full rounded-md border border-[#e5e7eb] px-2">
                <option>NET-1 (COMMAND)</option>
              </select>
            </div>

            <div className="space-y-1 text-xs">
              <label className="text-slate-500">ACTIVE FREQUENCY (MHz)</label>
              <input className="h-8 w-full rounded-md border border-[#e5e7eb] px-2" defaultValue="123.4500" />
            </div>

            <div className="space-y-1 text-xs">
              <label className="text-slate-500">STANDBY FREQUENCY</label>
              <input className="h-8 w-full rounded-md border border-[#e5e7eb] px-2" defaultValue="125.6250" />
            </div>

            <div className="space-y-1 text-xs">
              <div className="flex items-center justify-between">
                <label className="text-slate-500">VOLUME</label>
                <span className="text-slate-600">38%</span>
              </div>
              <input type="range" defaultValue={38} className="w-full accent-[#5b7f9f]" />
            </div>

            <div className="space-y-1 text-xs">
              <div className="flex items-center justify-between">
                <label className="text-slate-500">TX POWER</label>
                <span className="text-slate-600">9.0 W</span>
              </div>
              <input type="range" defaultValue={45} className="w-full accent-[#5b7f9f]" />
            </div>

            <div className="space-y-1 text-xs">
              <div className="flex items-center justify-between">
                <label className="text-slate-500">SIGNAL STRENGTH</label>
                <span className="text-slate-600">-68 dBm</span>
              </div>
              <div className="flex gap-1">
                {bars.map((_, i) => (
                  <span key={i} className={`h-2 flex-1 rounded-sm ${i < 9 ? 'bg-[#78b863]' : 'bg-slate-200'}`} />
                ))}
              </div>
            </div>

            <button
              className={`h-11 w-full rounded-md text-sm font-semibold text-white shadow-[0_2px_8px_rgba(59,130,246,0.25)] ${
                transmitting ? 'bg-[#1d4ed8]' : 'bg-[#3b82f6]'
              }`}
              onMouseDown={() => setTransmitting(true)}
              onMouseUp={() => setTransmitting(false)}
              onMouseLeave={() => setTransmitting(false)}
              onTouchStart={() => setTransmitting(true)}
              onTouchEnd={() => setTransmitting(false)}
            >
              {transmitting ? 'PTT TRANSMITTING...' : 'PTT'}
            </button>

            <div className="grid grid-cols-2 gap-1">
              <button className="h-8 rounded-md border border-[#e5e7eb] bg-slate-100 text-xs">MONITOR</button>
              <button className="h-8 rounded-md border border-[#e5e7eb] bg-slate-100 text-xs">SQUELCH</button>
            </div>

            <div className="space-y-1 border-t border-[#e5e7eb] pt-2 text-xs">
              <p className="font-semibold text-slate-700">AUDIO QUALITY</p>
              <p className="text-slate-600">SNR: 14.2 dB</p>
              <p className="text-slate-500">Codec: Codec2 (2.4 kbps)</p>
              <p className="text-slate-500">DSP: AWGN + Bandpass (300-3400 Hz)</p>
            </div>
          </aside>

          <section className="space-y-3">
            <div className="rounded-md border border-[#e5e7eb] p-2">
              <div className="mb-2 flex items-center justify-between text-xs">
                <h3 className="font-semibold text-slate-700">TRANSMISSION MONITOR</h3>
                <div className="flex items-center gap-3 text-slate-500">
                  <span>RF Signal</span>
                  <span className={`font-semibold ${transmitting ? 'text-blue-700' : 'text-emerald-700'}`}>{transmitting ? 'ACTIVE' : 'IDLE'}</span>
                </div>
              </div>

              <div className="relative h-[180px] rounded-md border border-[#e5e7eb] bg-slate-50">
                <svg viewBox="0 0 1000 220" className="absolute inset-0 h-full w-full">
                  {transmitting ? (
                    <path
                      d="M72 96 C130 84, 176 110, 246 96 C318 82, 376 116, 440 96 C510 78, 574 114, 638 96 C702 80, 768 112, 838 96 C878 88, 906 96, 934 96"
                      fill="none"
                      stroke="#3b82f6"
                      strokeWidth="3"
                      strokeLinecap="round"
                      className="animate-pulse"
                    />
                  ) : (
                    <line x1="72" y1="96" x2="934" y2="96" stroke="#62bb80" strokeWidth="3" strokeLinecap="round" />
                  )}
                  <circle cx="72" cy="96" r="2.5" fill="#62bb80" />
                  <circle cx="934" cy="96" r="2.5" fill="#62bb80" />
                </svg>
                <div className="absolute bottom-6 left-7 text-xs font-semibold text-slate-700">ALPHA-1 TX</div>
                <div className="absolute bottom-6 right-7 text-xs font-semibold text-slate-700">BRAVO-2 RX</div>
                <div className="absolute left-4 top-8 text-slate-600">📡</div>
                <div className="absolute right-4 top-8 text-slate-600">📡</div>

                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 rounded-md border border-[#e5e7eb] bg-white px-3 py-2 text-[11px] text-slate-600 shadow-[0_2px_8px_rgba(15,23,42,0.08)]">
                  <p>Distance: 12.45 km</p>
                  <p>Path Loss: 136.8 dB</p>
                  <p>SNR: 14.2 dB</p>
                  <p>BER: 6.8%</p>
                  <p>JSR: 6.0 dB</p>
                </div>
              </div>
            </div>

            <div className="rounded-md border border-[#e5e7eb] p-2">
              <div className="mb-2 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <button className="rounded-md border border-[#e5e7eb] bg-slate-100 px-2 py-1 font-semibold text-slate-700">MAP VIEW</button>
                  <button className="rounded-md border border-[#e5e7eb] bg-white px-2 py-1 text-slate-500">TERRAIN PROFILE</button>
                </div>
                <select className="rounded-md border border-[#e5e7eb] bg-white px-2 py-1 text-slate-600">
                  <option>Hybrid</option>
                </select>
              </div>
              <div
                className="relative h-[220px] rounded-md border border-[#e5e7eb] bg-slate-400 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=80')",
                }}
              >
                <div className="absolute inset-0 rounded-md bg-slate-900/25" />
                <div className="absolute left-16 top-36 text-xs font-semibold text-white">ALPHA-1</div>
                <div className="absolute right-16 top-9 text-xs font-semibold text-white">BRAVO-2</div>
                <svg viewBox="0 0 1000 320" className="absolute inset-0 h-full w-full">
                  <polygon points="120,250 430,190 190,95" fill="rgba(59,130,246,0.28)" />
                  <polygon points="855,60 610,130 790,230" fill="rgba(132,204,22,0.28)" />
                  <line x1="180" y1="214" x2="808" y2="92" stroke="#ffffff" strokeDasharray="6 4" strokeWidth="2" />
                  <g transform="translate(180 214)">
                    <circle cx="0" cy="0" r="11" fill="rgba(255,255,255,0.18)" />
                    <line x1="-12" y1="16" x2="0" y2="-20" stroke="#f8fafc" strokeWidth="3" strokeLinecap="round" />
                    <line x1="12" y1="16" x2="0" y2="-20" stroke="#f8fafc" strokeWidth="3" strokeLinecap="round" />
                    <line x1="-7" y1="-2" x2="7" y2="-2" stroke="#f8fafc" strokeWidth="2" strokeLinecap="round" />
                    <circle cx="0" cy="-20" r="2.5" fill="#f8fafc" />
                  </g>
                  <g transform="translate(808 92)">
                    <circle cx="0" cy="0" r="11" fill="rgba(255,255,255,0.18)" />
                    <line x1="-12" y1="16" x2="0" y2="-20" stroke="#f8fafc" strokeWidth="3" strokeLinecap="round" />
                    <line x1="12" y1="16" x2="0" y2="-20" stroke="#f8fafc" strokeWidth="3" strokeLinecap="round" />
                    <line x1="-7" y1="-2" x2="7" y2="-2" stroke="#f8fafc" strokeWidth="2" strokeLinecap="round" />
                    <circle cx="0" cy="-20" r="2.5" fill="#f8fafc" />
                  </g>
                  <text x="470" y="145" fill="#ffffff" fontSize="14">
                    12.45 km
                  </text>
                </svg>
                <div className="absolute bottom-3 left-3 rounded-md border border-[#e5e7eb] bg-white/90 px-2 py-1 text-[10px] text-slate-700">
                  SNR (dB): {'>'}20 / 10-20 / 0-10 / {'<'}0
                </div>
              </div>
            </div>

            <div className="rounded-md border border-[#e5e7eb] p-2">
              <h3 className="mb-2 text-xs font-semibold text-slate-700">TRANSMISSION LOG</h3>
              <div className="overflow-x-auto">
                <table className="min-w-full border-collapse text-[11px]">
                  <thead>
                    <tr className="bg-slate-50 text-left text-slate-500">
                      <th className="border border-[#e5e7eb] px-2 py-1">TIME (UTC)</th>
                      <th className="border border-[#e5e7eb] px-2 py-1">FROM</th>
                      <th className="border border-[#e5e7eb] px-2 py-1">TO</th>
                      <th className="border border-[#e5e7eb] px-2 py-1">FREQUENCY</th>
                      <th className="border border-[#e5e7eb] px-2 py-1">MODE</th>
                      <th className="border border-[#e5e7eb] px-2 py-1">DURATION</th>
                      <th className="border border-[#e5e7eb] px-2 py-1">SNR</th>
                      <th className="border border-[#e5e7eb] px-2 py-1">JSR</th>
                      <th className="border border-[#e5e7eb] px-2 py-1">TRANSCRIPT</th>
                      <th className="border border-[#e5e7eb] px-2 py-1">STATUS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tableRows.map((row) => (
                      <tr key={row[0]} className="text-slate-700">
                        {row.map((col, i) => (
                          <td key={`${row[0]}-${i}`} className="border border-[#e5e7eb] px-2 py-1">
                            {col}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <aside className="space-y-3">
            <div className="rounded-md border border-[#e5e7eb] p-3">
              <h3 className="mb-2 text-xs font-semibold text-slate-700">POSITION & ANTENNA</h3>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <input className="h-8 rounded-md border border-[#e5e7eb] px-2" defaultValue="27.1767 °N" />
                <input className="h-8 rounded-md border border-[#e5e7eb] px-2" defaultValue="78.0081 °E" />
              </div>
              <input className="mt-2 h-8 w-full rounded-md border border-[#e5e7eb] px-2 text-xs" defaultValue="35.0 m" />
              <select className="mt-2 h-8 w-full rounded-md border border-[#e5e7eb] px-2 text-xs">
                <option>Whip Antenna</option>
              </select>
              <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
                <input className="h-8 rounded-md border border-[#e5e7eb] px-2" defaultValue="135 °" />
                <input className="h-8 rounded-md border border-[#e5e7eb] px-2" defaultValue="2.5 °" />
              </div>
              <button className="mt-2 h-8 w-full rounded-md bg-[#5b7f9f] text-xs font-semibold text-white">UPDATE POSITION</button>
            </div>

            <div className="rounded-md border border-[#e5e7eb] p-3">
              <h3 className="mb-2 text-xs font-semibold text-slate-700">EW CONTROL</h3>
              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="text-slate-500">JAMMING STATUS</span>
                <span className="font-semibold text-emerald-700">ACTIVE</span>
              </div>
              <select className="h-8 w-full rounded-md border border-[#e5e7eb] px-2 text-xs">
                <option>Spot</option>
                <option>Barrage</option>
                <option>Sweep</option>
                <option>Deceptive</option>
              </select>
              <label className="mt-2 block text-xs text-slate-500">JSR (dB)</label>
              <input type="range" defaultValue={60} className="w-full accent-[#5b7f9f]" />
              <div className="mt-2 grid grid-cols-[1fr_auto_1fr] items-center gap-1 text-xs">
                <input className="h-8 rounded-md border border-[#e5e7eb] px-2" defaultValue="120.000" />
                <span className="text-center text-slate-500">to</span>
                <input className="h-8 rounded-md border border-[#e5e7eb] px-2" defaultValue="130.000" />
              </div>
            </div>

            <div className="rounded-md border border-[#e5e7eb] p-3">
              <h3 className="mb-2 text-xs font-semibold text-slate-700">SIGINT</h3>
              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="text-slate-500">Pattern Risk: 45%</span>
                <span className="font-semibold text-amber-600">MEDIUM</span>
              </div>
              <button className="h-8 w-full rounded-md border border-[#e5e7eb] bg-slate-100 text-xs">VIEW SIGINT LOG</button>
            </div>

            <div className="rounded-md border border-[#e5e7eb] p-3">
              <h3 className="mb-2 text-xs font-semibold text-slate-700">SYSTEM STATUS</h3>
              {[
                ['Server', 'Online'],
                ['VoIP', 'Connected'],
                ['DSP Engine', 'Active'],
                ['Terrain Engine', 'Active'],
                ['EW Engine', 'Active'],
                ['Database', 'Logging'],
              ].map(([k, v]) => (
                <div key={k} className="mb-1 flex items-center justify-between text-xs">
                  <span className="text-slate-500">{k}</span>
                  <span className="text-emerald-700">{v}</span>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}

export default App
