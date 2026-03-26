import { useState } from 'react'
import { workedExamples, formulas, pseudocode } from '../../data/interestData'
import { InterestModuleNav } from './InterestConfig'

export default function InterestCalculator() {
  const [activeExample, setActiveExample] = useState(workedExamples[0])
  const [showScenarioB, setShowScenarioB] = useState(false)
  const [activeView, setActiveView] = useState('examples') // 'examples' | 'formulas' | 'pseudocode'

  // Live calculator state
  const [calcRate, setCalcRate] = useState(36)
  const [calcPrincipal, setCalcPrincipal] = useState(10000)
  const [calcDays, setCalcDays] = useState(30)
  const daily = calcRate / 100 / 365
  const interest = calcPrincipal * daily * calcDays
  const effectiveAnnual = (Math.pow(1 + daily, 365) - 1) * 100

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Interest Calculation Engine</h1>
          <p className="page-subtitle">Worked examples · Live calculator · Formula definitions · Calculation pseudocode</p>
        </div>
      </div>

      <InterestModuleNav active="calculator" />

      {/* View selector */}
      <div style={{ display: 'flex', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', overflow: 'hidden', width: 'fit-content', marginBottom: 24 }}>
        {[['examples','📚 Worked Examples'],['formulas','📐 Formula Definitions'],['pseudocode','💻 Calculation Pseudocode']].map(([val, label]) => (
          <button key={val} onClick={() => setActiveView(val)} style={{ padding: '8px 18px', fontSize: 12, fontWeight: 700, cursor: 'pointer', border: 'none', transition: 'all 0.15s', background: activeView === val ? 'linear-gradient(135deg, #0ea5e9, #3563d4)' : 'var(--bg-base)', color: activeView === val ? '#fff' : 'var(--text-secondary)' }}>
            {label}
          </button>
        ))}
      </div>

      {/* ── WORKED EXAMPLES ── */}
      {activeView === 'examples' && (
        <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 20 }}>
          {/* Example nav */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {workedExamples.map(ex => (
              <div key={ex.id} onClick={() => { setActiveExample(ex); setShowScenarioB(false) }}
                style={{ padding: '14px', border: `2px solid ${activeExample.id === ex.id ? ex.color : 'var(--border-subtle)'}`, borderRadius: 'var(--radius-lg)', cursor: 'pointer', background: activeExample.id === ex.id ? ex.color + '10' : 'var(--bg-card)', transition: 'all 0.15s' }}>
                <div style={{ fontSize: 22, marginBottom: 6 }}>{ex.icon}</div>
                <div style={{ fontWeight: 700, fontSize: 13, color: activeExample.id === ex.id ? ex.color : 'var(--text-primary)', marginBottom: 4, lineHeight: 1.3 }}>{ex.title}</div>
                <div style={{ fontSize: 10, color: 'var(--text-muted)', lineHeight: 1.4 }}>{ex.subtitle}</div>
              </div>
            ))}

            {/* Scenario A/B toggle */}
            {activeExample.stepsB && (
              <div style={{ display: 'flex', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
                <button onClick={() => setShowScenarioB(false)} style={{ flex: 1, padding: '7px', fontSize: 11, fontWeight: 700, cursor: 'pointer', border: 'none', background: !showScenarioB ? '#16a34a' : 'var(--bg-base)', color: !showScenarioB ? '#fff' : 'var(--text-secondary)' }}>
                  ✅ Full Payment
                </button>
                <button onClick={() => setShowScenarioB(true)} style={{ flex: 1, padding: '7px', fontSize: 11, fontWeight: 700, cursor: 'pointer', border: 'none', background: showScenarioB ? '#dc2626' : 'var(--bg-base)', color: showScenarioB ? '#fff' : 'var(--text-secondary)' }}>
                  ❌ Partial Pay
                </button>
              </div>
            )}

            {/* Live calculator */}
            <div className="card" style={{ padding: 14 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 10 }}>🧮 Quick Calculator</div>
              {[
                { label: 'Annual Rate (%)', val: calcRate, set: setCalcRate, min: 0, max: 60, step: 0.5, color: '#3563d4' },
                { label: 'Principal (EGP)', val: calcPrincipal, set: setCalcPrincipal, min: 1000, max: 500000, step: 1000, color: '#d97706' },
                { label: 'Days', val: calcDays, set: setCalcDays, min: 1, max: 365, step: 1, color: '#7c3aed' },
              ].map(({ label, val, set, min, max, step, color }) => (
                <div key={label} style={{ marginBottom: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'var(--text-muted)', marginBottom: 3 }}>
                    <span>{label}</span>
                    <span style={{ fontFamily: 'JetBrains Mono', color, fontWeight: 700 }}>{label.includes('%') ? `${val}%` : label.includes('EGP') ? `₤${val.toLocaleString()}` : val}</span>
                  </div>
                  <input type="range" min={min} max={max} step={step} value={val} onChange={e => set(Number(e.target.value))} style={{ width: '100%', accentColor: color }} />
                </div>
              ))}
              <div style={{ background: 'rgba(53,99,212,0.1)', border: '1px solid rgba(53,99,212,0.25)', borderRadius: 'var(--radius-md)', padding: '10px', marginTop: 6 }}>
                <div style={{ fontSize: 9, color: 'var(--text-muted)', marginBottom: 1 }}>₤{calcPrincipal.toLocaleString()} × {calcRate}% ÷ 365 × {calcDays} days</div>
                <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--primary-200)', fontFamily: 'JetBrains Mono' }}>₤{interest.toFixed(2)}</div>
                <div style={{ fontSize: 9, color: 'var(--text-muted)', marginTop: 2 }}>EAR: {effectiveAnnual.toFixed(2)}%</div>
              </div>
            </div>
          </div>

          {/* Worked example steps */}
          <div>
            <div className="card" style={{ borderLeft: `4px solid ${activeExample.color}`, marginBottom: 16 }}>
              <div className="flex items-center gap-3" style={{ marginBottom: 12 }}>
                <span style={{ fontSize: 28 }}>{activeExample.icon}</span>
                <div>
                  <div style={{ fontSize: 18, fontWeight: 700 }}>{activeExample.title}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{activeExample.subtitle}</div>
                </div>
              </div>
              {/* Scenario metadata */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 14 }}>
                {[
                  ['Product', activeExample.scenario.product],
                  ['Annual Rate', `${activeExample.scenario.annualRate}%`],
                  ['Principal', `₤${activeExample.scenario.principal.toLocaleString()}`],
                  ['Tx / Start Date', activeExample.scenario.txDate],
                  ['Statement Cut', activeExample.scenario.statementDate],
                  ['Due Date', activeExample.scenario.dueDate || activeExample.scenario.paymentDate],
                ].map(([k, v]) => (
                  <div key={k} style={{ background: 'var(--bg-base)', borderRadius: 'var(--radius-sm)', padding: '7px 10px' }}>
                    <div style={{ fontSize: 9, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{k}</div>
                    <div style={{ fontWeight: 700, fontSize: 13, color: activeExample.color }}>{v}</div>
                  </div>
                ))}
              </div>

              {/* Scenario selector callout */}
              {showScenarioB && activeExample.scenarioB && (
                <div style={{ background: 'rgba(220,38,38,0.08)', border: '1px solid rgba(220,38,38,0.2)', borderRadius: 'var(--radius-md)', padding: '8px 12px', marginBottom: 14, fontSize: 12, color: '#f87171' }}>
                  ❌ <strong>Partial Payment Scenario:</strong> {activeExample.scenarioB.note}
                </div>
              )}

              {/* Steps */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 0, position: 'relative' }}>
                <div style={{ position: 'absolute', left: 16, top: 20, bottom: 20, width: 2, background: 'var(--border-subtle)' }} />
                {(showScenarioB && activeExample.stepsB ? activeExample.stepsB : activeExample.steps).map((step, i) => {
                  const isKey = step.value.includes('₤') && (step.value.includes('WAIVED') || step.value.includes('₤0') || step.value.includes('Total') || i === (activeExample.steps.length - 1))
                  return (
                    <div key={i} style={{ display: 'flex', gap: 14, padding: '8px 0', position: 'relative' }}>
                      <div style={{ width: 12, height: 12, borderRadius: '50%', background: isKey ? activeExample.color : 'var(--border-default)', border: `2px solid ${isKey ? activeExample.color : 'var(--border-subtle)'}`, zIndex: 1, flexShrink: 0, marginTop: 4, boxShadow: isKey ? `0 0 0 3px ${activeExample.color}33` : undefined }} />
                      <div style={{ flex: 1 }}>
                        <div className="flex justify-between items-start" style={{ marginBottom: 2 }}>
                          <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{step.label}</span>
                          <span style={{ fontFamily: 'JetBrains Mono', fontSize: 13, fontWeight: 800, color: isKey ? activeExample.color : 'var(--text-primary)', textAlign: 'right', maxWidth: '60%' }}>{step.value}</span>
                        </div>
                        {step.note && <div style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.4 }}>{step.note}</div>}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Formula + Waiver Logic */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <div className="card">
                <div className="section-title">📐 Formula for This Example</div>
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: 12, color: '#4ade80', background: 'var(--bg-base)', padding: '12px 14px', borderRadius: 'var(--radius-md)', marginBottom: 12, lineHeight: 1.7, whiteSpace: 'pre-wrap' }}>{activeExample.formula}</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                  {Object.entries(activeExample.variables).map(([k, v]) => (
                    <div key={k} style={{ display: 'flex', gap: 8, fontSize: 11 }}>
                      <span style={{ fontFamily: 'JetBrains Mono', color: activeExample.color, fontWeight: 700, minWidth: 120 }}>{k}</span>
                      <span style={{ color: 'var(--text-secondary)' }}>{v}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="card" style={{ borderLeft: `4px solid ${activeExample.id === 'WE-CASH' ? '#dc2626' : '#16a34a'}` }}>
                <div className="section-title">🎁 Grace Period / Waiver Logic</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.7 }}>{activeExample.waiverLogic}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── FORMULA DEFINITIONS ── */}
      {activeView === 'formulas' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 16 }}>
          {formulas.map(fm => (
            <div key={fm.id} className="card" style={{ borderLeft: `4px solid ${fm.color}` }}>
              <div style={{ fontSize: 9, fontFamily: 'JetBrains Mono', color: 'var(--text-muted)', marginBottom: 4 }}>{fm.id}</div>
              <div style={{ fontWeight: 700, fontSize: 15, color: fm.color, marginBottom: 12 }}>{fm.label}</div>
              {/* Formula block */}
              <div style={{ background: 'var(--bg-base)', borderRadius: 'var(--radius-md)', padding: '12px 16px', marginBottom: 14, textAlign: 'center' }}>
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: 16, fontWeight: 800, color: '#4ade80', letterSpacing: '0.02em', lineHeight: 1.7, whiteSpace: 'pre-wrap' }}>{fm.formula}</div>
              </div>
              {/* Variables */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 14 }}>
                {Object.entries(fm.components).map(([k, v]) => (
                  <div key={k} style={{ display: 'flex', gap: 8, padding: '5px 0', borderBottom: '1px solid var(--border-subtle)' }}>
                    <span style={{ fontFamily: 'JetBrains Mono', fontWeight: 700, color: fm.color, fontSize: 12, minWidth: 80 }}>{k}</span>
                    <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{v}</span>
                  </div>
                ))}
              </div>
              <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 4, fontWeight: 700, textTransform: 'uppercase' }}>Applies to</div>
              <div className="flex gap-2 flex-wrap">
                {fm.applicableTo.map(t => <span key={t} style={{ background: fm.color + '15', color: fm.color, padding: '2px 7px', borderRadius: 'var(--radius-full)', fontSize: 9, fontWeight: 700 }}>{t}</span>)}
              </div>
            </div>
          ))}

          {/* Daily accrual example walkthrough */}
          <div className="card" style={{ borderLeft: '4px solid #0284c7', gridColumn: '1 / -1' }}>
            <div style={{ fontWeight: 700, fontSize: 15, color: '#0284c7', marginBottom: 12 }}>Example: Effective Annual Rate vs Nominal Rate</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
              {[
                { product: 'Visa Classic (36%)', nominal: 36, ear: ((Math.pow(1 + 0.36/365, 365) - 1) * 100).toFixed(3), color: '#3563d4' },
                { product: 'Visa Gold (33%)',    nominal: 33, ear: ((Math.pow(1 + 0.33/365, 365) - 1) * 100).toFixed(3), color: '#d97706' },
                { product: 'MC World Elite (27%)', nominal: 27, ear: ((Math.pow(1 + 0.27/365, 365) - 1) * 100).toFixed(3), color: '#0284c7' },
              ].map(p => (
                <div key={p.product} style={{ background: 'var(--bg-base)', borderRadius: 'var(--radius-md)', padding: '12px 14px', textAlign: 'center' }}>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 6 }}>{p.product}</div>
                  <div style={{ display: 'flex', justifyContent: 'space-around' }}>
                    <div>
                      <div style={{ fontSize: 9, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Nominal APR</div>
                      <div style={{ fontSize: 20, fontWeight: 800, color: p.color, fontFamily: 'JetBrains Mono' }}>{p.nominal}%</div>
                    </div>
                    <div style={{ color: 'var(--text-muted)', fontSize: 20, alignSelf: 'center' }}>→</div>
                    <div>
                      <div style={{ fontSize: 9, color: 'var(--text-muted)', textTransform: 'uppercase' }}>EAR (daily)</div>
                      <div style={{ fontSize: 20, fontWeight: 800, color: '#f87171', fontFamily: 'JetBrains Mono' }}>{p.ear}%</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── PSEUDOCODE ── */}
      {activeView === 'pseudocode' && (
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 240px', gap: 16 }}>
            <div>
              <div className="section-title" style={{ marginBottom: 12 }}>Calculation Engine Pseudocode</div>
              <div style={{ background: '#0d1117', border: '1px solid #30363d', borderRadius: 'var(--radius-lg)', padding: '20px 24px', overflow: 'auto' }}>
                <pre style={{ fontFamily: 'JetBrains Mono', fontSize: 11.5, lineHeight: 1.8, color: '#e6edf3', margin: 0, whiteSpace: 'pre-wrap' }}>
                  {pseudocode.split('\n').map((line, i) => {
                    let color = '#e6edf3'
                    if (line.trim().startsWith('//')) color = '#8b949e'
                    else if (/\b(function|const|let|for|if|else|return|continue)\b/.test(line)) color = '#ff7b72'
                    else if (/\b(STOP|PAUSE|ACCRUE|TRUE|FALSE)\b/.test(line)) color = '#79c0ff'
                    else if (/₤|'[^']*'|"[^"]*"/.test(line)) color = '#a5d6ff'
                    else if (/[0-9]+/.test(line) && !/function|const|let/.test(line)) color = '#f2cc60'
                    return <span key={i} style={{ color }}>{line}{'\n'}</span>
                  })}
                </pre>
              </div>
            </div>
            {/* Key decisions sidebar */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="card">
                <div className="section-title">🔑 Key Decision Points</div>
                {[
                  { icon: '1', label: 'Stop check first', detail: 'CHARGED_OFF/CLOSED accounts skip all accrual before any calculation' },
                  { icon: '2', label: 'Start date fork', detail: 'TRANSACTION_DATE vs NEXT_CYCLE_START vs PURCHASE_DATE — critical difference' },
                  { icon: '3', label: 'Waiver check', detail: 'Full payment by due date → zero interest. Partial → interest on FULL billed amount' },
                  { icon: '4', label: 'VAT exemption', detail: 'Interest charges are VAT-exempt in Egypt per CBE regulations' },
                  { icon: '5', label: 'Audit always', detail: 'Every accrual, waiver, and stop event must create an immutable audit record' },
                ].map(d => (
                  <div key={d.icon} style={{ display: 'flex', gap: 8, padding: '7px 0', borderBottom: '1px solid var(--border-subtle)' }}>
                    <span style={{ background: 'var(--primary-400)', color: '#fff', width: 18, height: 18, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, fontWeight: 800, flexShrink: 0 }}>{d.icon}</span>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 11, color: 'var(--text-primary)' }}>{d.label}</div>
                      <div style={{ fontSize: 10, color: 'var(--text-muted)', lineHeight: 1.4 }}>{d.detail}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="card">
                <div className="section-title">⏱️ Performance Notes</div>
                {[
                  ['Batch window', '23:00 – 02:00'],
                  ['Max accounts', '~500K / hour'],
                  ['Parallelism', 'By cut-group shard'],
                  ['Retry logic', '3× on failure'],
                  ['Reconciliation', 'T+1 morning'],
                ].map(([k, v]) => (
                  <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, padding: '4px 0', borderBottom: '1px solid var(--border-subtle)' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>{k}</span>
                    <span style={{ fontWeight: 700, fontFamily: 'JetBrains Mono', fontSize: 10 }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
