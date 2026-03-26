import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { cycleConfigs, sampleCycleCalendar } from '../../data/cycleData'

export function CycleModuleNav({ active }) {
  const navigate = useNavigate()
  const items = [
    { key: 'config',   label: '⚙️ Cycle Config',       href: '/cycle/config'   },
    { key: 'payments', label: '💳 Payment Processing', href: '/cycle/payments' },
    { key: 'cycleend', label: '🔄 Cycle-End Engine',   href: '/cycle/cycleend' },
  ]
  return (
    <div className="flex gap-1 mb-6" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', padding: 4, width: 'fit-content' }}>
      {items.map(item => (
        <button key={item.key} onClick={() => navigate(item.href)}
          style={{ padding: '7px 16px', borderRadius: 'var(--radius-md)', fontSize: 12, fontWeight: 700, cursor: 'pointer', border: 'none', transition: 'all 0.15s', background: active === item.key ? 'linear-gradient(135deg, #16a34a, #059669)' : 'transparent', color: active === item.key ? '#fff' : 'var(--text-secondary)' }}>
          {item.label}
        </button>
      ))}
    </div>
  )
}

const FIRST_CYCLE_LABELS = { PRORATA: { label: 'Pro-Rata', desc: 'First cycle shortened from open date to next cut day', color: '#3563d4' }, FULL_CYCLE: { label: 'Full Cycle', desc: 'First cycle starts from next cut day — skip partial period', color: '#7c3aed' }, SKIP_FIRST: { label: 'Skip First', desc: 'No statement for first partial period', color: '#d97706' } }
const START_BASIS_LABELS = { ACCOUNT_OPEN_DATE: 'Account open date drives first cut', FIXED_CALENDAR: 'Fixed calendar day each month' }

export default function CycleConfig() {
  const [selectedProduct, setSelectedProduct] = useState(cycleConfigs[0])
  const [activeView, setActiveView] = useState('config') // 'config' | 'calendar'

  const firstCycleInfo = FIRST_CYCLE_LABELS[selectedProduct.firstCycleRule] || {}

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Credit Cycle Configuration</h1>
          <p className="page-subtitle">Cycle duration · Cut day · Pay-by date · First-cycle rules · Product linkage · Calendar view</p>
        </div>
      </div>

      <CycleModuleNav active="config" />

      {/* View toggle */}
      <div style={{ display: 'flex', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', overflow: 'hidden', width: 'fit-content', marginBottom: 24 }}>
        {[['config','📋 Product Config'],['calendar','📅 Cycle Calendar']].map(([val, label]) => (
          <button key={val} onClick={() => setActiveView(val)} style={{ padding: '8px 18px', fontSize: 12, fontWeight: 700, cursor: 'pointer', border: 'none', transition: 'all 0.15s', background: activeView === val ? 'linear-gradient(135deg, #16a34a, #059669)' : 'var(--bg-base)', color: activeView === val ? '#fff' : 'var(--text-secondary)' }}>
            {label}
          </button>
        ))}
      </div>

      {activeView === 'config' && (
        <>
          {/* Product selector cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10, marginBottom: 24 }}>
            {cycleConfigs.map(p => (
              <div key={p.id} onClick={() => setSelectedProduct(p)} className="card"
                style={{ cursor: 'pointer', borderTop: `3px solid ${p.color}`, border: selectedProduct.id === p.id ? `2px solid ${p.color}` : `1px solid var(--border-subtle)`, borderTop: `3px solid ${p.color}`, boxShadow: selectedProduct.id === p.id ? `0 0 0 2px ${p.color}33` : undefined, transition: 'all 0.15s', textAlign: 'center' }}>
                <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 4, lineHeight: 1.3 }}>{p.product}</div>
                <div style={{ fontSize: 22, fontWeight: 800, color: p.color, fontFamily: 'JetBrains Mono' }}>Day {p.statementCutDay}</div>
                <div style={{ fontSize: 9, color: 'var(--text-muted)' }}>statement cut</div>
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
            {/* Cycle parameters */}
            <div className="card" style={{ borderLeft: `4px solid ${selectedProduct.color}` }}>
              <div className="section-title">📋 {selectedProduct.product} — Cycle Parameters</div>
              {[
                ['Cycle Duration', `${selectedProduct.cycleDuration} ${selectedProduct.cycleDurationUnit}`],
                ['Statement Cut Day', `Day ${selectedProduct.statementCutDay} of each month`],
                ['Pay-By Date', `${selectedProduct.payByDateOffset} days after statement cut`],
                ['Grace Period', `${selectedProduct.gracePeriodDays} days`],
                ['Cycle Start Basis', START_BASIS_LABELS[selectedProduct.cycleStartBasis]],
                ['First Cycle Rule', selectedProduct.firstCycleRule],
                ['Min Pay Method', selectedProduct.minimumPaymentMethod],
                ['Min Pay Flat', `₤${selectedProduct.minPayFlat}`],
                ['Min Pay %', `${selectedProduct.minPayPercentage}%`],
                ['Includes Interest', selectedProduct.minPayIncludesInterest ? '✅ Yes' : '❌ No'],
                ['Includes Fees', selectedProduct.minPayIncludesFees ? '✅ Yes' : '❌ No'],
                ['Late Fee Grace', `${selectedProduct.lateFeeGraceDays} day(s) after due date`],
              ].map(([k, v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 0', borderBottom: '1px solid var(--border-subtle)', fontSize: 12, alignItems: 'center' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>{k}</span>
                  <span style={{ fontWeight: 600, textAlign: 'right', maxWidth: '55%' }}>{v}</span>
                </div>
              ))}
            </div>

            {/* Visual timeline + first cycle rule */}
            <div>
              {/* First cycle rule callout */}
              <div className="card" style={{ marginBottom: 14, borderLeft: `4px solid ${firstCycleInfo.color}` }}>
                <div style={{ fontWeight: 700, fontSize: 13, color: firstCycleInfo.color, marginBottom: 4 }}>{firstCycleInfo.label} — First Cycle Rule</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{firstCycleInfo.desc}</div>
              </div>

              {/* Example cycle timeline */}
              <div className="card">
                <div className="section-title">📅 Example Timeline — {selectedProduct.product}</div>
                {[
                  { icon: '📂', label: 'Account Open', value: selectedProduct.example.openDate, color: '#16a34a' },
                  { icon: '✂️', label: 'First Statement Cut', value: selectedProduct.example.firstCutDate, color: selectedProduct.color },
                  { icon: '💳', label: 'First Pay-By Date', value: selectedProduct.example.firstPayBy, color: '#dc2626' },
                ].map((evt, i) => (
                  <div key={i} style={{ display: 'flex', gap: 12, padding: '10px 0', borderBottom: i < 2 ? '1px solid var(--border-subtle)' : 'none', position: 'relative' }}>
                    {i < 2 && <div style={{ position: 'absolute', left: 14, top: 36, width: 2, height: '100%', background: 'var(--border-subtle)' }} />}
                    <div style={{ width: 28, height: 28, borderRadius: '50%', background: evt.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, flexShrink: 0, zIndex: 1 }}>{evt.icon}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{evt.label}</div>
                      <div style={{ fontWeight: 700, fontSize: 15, color: evt.color, fontFamily: 'JetBrains Mono' }}>{evt.value}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Cycle math */}
              <div className="card" style={{ marginTop: 14 }}>
                <div className="section-title">🧮 Cycle Date Calculator</div>
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: '#4ade80', background: 'var(--bg-base)', padding: '10px', borderRadius: 'var(--radius-md)', lineHeight: 1.8 }}>
                  <div><span style={{ color: '#8b949e' }}>// Statement Cut</span></div>
                  <div>cutDate = cycleStartDate + {selectedProduct.cycleDuration} days</div>
                  <div style={{ marginTop: 4 }}><span style={{ color: '#8b949e' }}>// Pay-By Date</span></div>
                  <div>payByDate = cutDate + {selectedProduct.payByDateOffset} days</div>
                  <div style={{ marginTop: 4 }}><span style={{ color: '#8b949e' }}>// Late Fee Trigger</span></div>
                  <div>lateFeeDate = payByDate + {selectedProduct.lateFeeGraceDays} days</div>
                </div>
              </div>
            </div>
          </div>

          {/* All products comparison table */}
          <div className="table-container">
            <div className="table-toolbar"><span className="table-title">All Products — Cycle Configuration Matrix</span></div>
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Duration</th>
                    <th>Cut Day</th>
                    <th>Pay-By Offset</th>
                    <th>Grace</th>
                    <th>First Cycle</th>
                    <th>Min Flat</th>
                    <th>Min %</th>
                    <th>Late Grace</th>
                  </tr>
                </thead>
                <tbody>
                  {cycleConfigs.map(p => (
                    <tr key={p.id} onClick={() => setSelectedProduct(p)} style={{ cursor: 'pointer', background: selectedProduct.id === p.id ? p.color + '08' : undefined }}>
                      <td style={{ fontWeight: 600, fontSize: 12, color: p.color }}>{p.product}</td>
                      <td style={{ fontFamily: 'JetBrains Mono' }}>{p.cycleDuration}d</td>
                      <td style={{ fontFamily: 'JetBrains Mono', fontWeight: 700, color: p.color }}>{p.statementCutDay}</td>
                      <td style={{ fontFamily: 'JetBrains Mono' }}>+{p.payByDateOffset}d</td>
                      <td style={{ fontFamily: 'JetBrains Mono' }}>{p.gracePeriodDays}d</td>
                      <td><span style={{ background: (FIRST_CYCLE_LABELS[p.firstCycleRule]?.color || '#64748b') + '1a', color: FIRST_CYCLE_LABELS[p.firstCycleRule]?.color || '#64748b', padding: '2px 7px', borderRadius: 'var(--radius-full)', fontSize: 9, fontWeight: 700 }}>{p.firstCycleRule}</span></td>
                      <td style={{ fontFamily: 'JetBrains Mono', fontWeight: 700 }}>₤{p.minPayFlat}</td>
                      <td style={{ fontFamily: 'JetBrains Mono', color: 'var(--gold-300)' }}>{p.minPayPercentage}%</td>
                      <td style={{ fontFamily: 'JetBrains Mono' }}>{p.lateFeeGraceDays}d</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* ── CALENDAR VIEW ── */}
      {activeView === 'calendar' && (
        <div>
          <div className="section-title" style={{ marginBottom: 14 }}>📅 March 2026 — Cycle Events Calendar</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 2, marginBottom: 24 }}>
            {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => (
              <div key={d} style={{ textAlign: 'center', fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', padding: 6 }}>{d}</div>
            ))}
            {/* March 2026 starts on Sunday */}
            {Array.from({ length: 31 }, (_, i) => {
              const day = i + 1
              const dateStr = `2026-03-${String(day).padStart(2,'0')}`
              const events = sampleCycleCalendar.find(e => e.date === dateStr)?.events || []
              return (
                <div key={day} style={{ background: events.length ? 'var(--bg-card)' : 'var(--bg-base)', border: `1px solid ${events.length ? events[0].color + '44' : 'var(--border-subtle)'}`, borderRadius: 'var(--radius-md)', padding: '6px 4px', minHeight: 70 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: events.length ? events[0].color : 'var(--text-secondary)', marginBottom: 3 }}>{day}</div>
                  {events.map((evt, j) => (
                    <div key={j} style={{ background: evt.color + '18', color: evt.color, padding: '2px 4px', borderRadius: 'var(--radius-sm)', fontSize: 8, fontWeight: 700, lineHeight: 1.2, marginBottom: 2 }}>
                      {evt.type === 'CUT' ? '✂️' : evt.type === 'DUE' ? '💳' : '🏦'} {evt.label.split('—')[0].trim()}
                    </div>
                  ))}
                </div>
              )
            })}
          </div>

          {/* Legend */}
          <div className="flex gap-4 mb-5">
            {[
              { icon: '✂️', label: 'Statement Cut', color: '#7c3aed' },
              { icon: '🏦', label: 'Claim File Gen', color: '#d97706' },
              { icon: '💳', label: 'Pay-By Due Date', color: '#dc2626' },
            ].map(l => (
              <div key={l.label} className="flex gap-2 items-center" style={{ fontSize: 11 }}>
                <span>{l.icon}</span>
                <span style={{ color: l.color, fontWeight: 700 }}>{l.label}</span>
              </div>
            ))}
          </div>

          {/* Events list */}
          <div className="table-container">
            <div className="table-toolbar"><span className="table-title">March 2026 — Cycle Events Timeline</span></div>
            <div className="table-scroll">
              <table>
                <thead><tr><th>Date</th><th>Type</th><th>Event</th></tr></thead>
                <tbody>
                  {sampleCycleCalendar.map((cal, i) => (
                    cal.events.map((evt, j) => (
                      <tr key={`${i}-${j}`}>
                        <td style={{ fontFamily: 'JetBrains Mono', fontWeight: 700, color: evt.color }}>{cal.date}</td>
                        <td><span style={{ background: evt.color + '22', color: evt.color, padding: '2px 8px', borderRadius: 'var(--radius-full)', fontSize: 10, fontWeight: 700 }}>{evt.type}</span></td>
                        <td style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{evt.label}</td>
                      </tr>
                    ))
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
