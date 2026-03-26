import { useState } from 'react'
import { minPaymentRules, allocationRules, surplusHandling, cycleEndSequence } from '../../data/cycleData'
import { CycleModuleNav } from './CycleConfig'

export default function CycleEndProcessing() {
  const [activeTab, setActiveTab] = useState('minpay')
  const [simOutstanding, setSimOutstanding] = useState(15000)
  const [simInterest, setSimInterest] = useState(370)
  const [simFees, setSimFees] = useState(50)
  const [simPastDue, setSimPastDue] = useState(0)
  const [simFlat, setSimFlat] = useState(300)
  const [simPct, setSimPct] = useState(5)

  const baseCalc = Math.max(simFlat, simOutstanding * simPct / 100)
  const minPay = Math.min(baseCalc + simInterest + simFees + simPastDue, simOutstanding)

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Cycle-End Processing Engine</h1>
          <p className="page-subtitle">Min payment · Payment allocation · Surplus handling · 10-step cycle-end sequence</p>
        </div>
      </div>
      <CycleModuleNav active="cycleend" />
      <div style={{ display: 'flex', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', overflow: 'hidden', width: 'fit-content', marginBottom: 24 }}>
        {[['minpay','🧮 Min Payment'],['allocation','📊 Allocation Logic'],['surplus','💰 Surplus Handling'],['sequence','🔄 Cycle-End Sequence']].map(([v,l]) => (
          <button key={v} onClick={() => setActiveTab(v)} style={{ padding: '8px 16px', fontSize: 12, fontWeight: 700, cursor: 'pointer', border: 'none', transition: 'all 0.15s', background: activeTab === v ? 'linear-gradient(135deg, #16a34a, #059669)' : 'var(--bg-base)', color: activeTab === v ? '#fff' : 'var(--text-secondary)' }}>{l}</button>
        ))}
      </div>

      {activeTab === 'minpay' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <div>
            <div className="card" style={{ borderLeft: '4px solid #16a34a', marginBottom: 16 }}>
              <div className="section-title">📐 Formula</div>
              <div style={{ fontFamily: 'JetBrains Mono', fontSize: 13, fontWeight: 700, color: '#4ade80', background: 'var(--bg-base)', padding: '12px 14px', borderRadius: 'var(--radius-md)', lineHeight: 1.7, marginBottom: 12 }}>{minPaymentRules.formula}</div>
              {minPaymentRules.parameters.map(p => (
                <div key={p.param} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--border-subtle)', fontSize: 12, alignItems: 'flex-start' }}>
                  <div><div style={{ fontWeight: 700 }}>{p.param}</div><div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{p.desc}</div></div>
                  <span style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: 'var(--gold-300)', textAlign: 'right', maxWidth: '40%' }}>{p.example}</span>
                </div>
              ))}
            </div>
            <div className="card">
              <div className="section-title">📋 Worked Example</div>
              {[minPaymentRules.workedExample.step1, minPaymentRules.workedExample.step2, minPaymentRules.workedExample.step3].map((s, i) => (
                <div key={i} style={{ padding: '6px 10px', background: i === 2 ? 'rgba(22,163,74,0.1)' : 'var(--bg-base)', borderRadius: 'var(--radius-sm)', marginBottom: 6, fontSize: 12, fontFamily: 'JetBrains Mono', color: i === 2 ? '#4ade80' : 'var(--text-secondary)' }}>Step {i+1}: {s}</div>
              ))}
              <div style={{ marginTop: 8, fontSize: 20, fontWeight: 800, color: '#16a34a', fontFamily: 'JetBrains Mono' }}>Min Payment = ₤{minPaymentRules.workedExample.result.toLocaleString()}</div>
            </div>
          </div>
          <div className="card">
            <div className="section-title">🧮 Live Min Payment Simulator</div>
            {[
              { label: 'Outstanding Balance', val: simOutstanding, set: setSimOutstanding, min: 1000, max: 500000, step: 1000, fmt: v => `₤${v.toLocaleString()}`, color: '#3563d4' },
              { label: 'Interest This Cycle', val: simInterest, set: setSimInterest, min: 0, max: 5000, step: 10, fmt: v => `₤${v}`, color: '#d97706' },
              { label: 'Fees This Cycle', val: simFees, set: setSimFees, min: 0, max: 2000, step: 10, fmt: v => `₤${v}`, color: '#7c3aed' },
              { label: 'Past Due Amount', val: simPastDue, set: setSimPastDue, min: 0, max: 50000, step: 500, fmt: v => `₤${v.toLocaleString()}`, color: '#dc2626' },
              { label: 'Flat Minimum', val: simFlat, set: setSimFlat, min: 100, max: 2000, step: 50, fmt: v => `₤${v}`, color: '#16a34a' },
              { label: 'Percentage', val: simPct, set: setSimPct, min: 1, max: 15, step: 0.5, fmt: v => `${v}%`, color: '#ea580c' },
            ].map(s => (
              <div key={s.label} style={{ marginBottom: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 3 }}>
                  <span style={{ color: 'var(--text-secondary)' }}>{s.label}</span>
                  <span style={{ fontFamily: 'JetBrains Mono', fontWeight: 700, color: s.color }}>{s.fmt(s.val)}</span>
                </div>
                <input type="range" min={s.min} max={s.max} step={s.step} value={s.val} onChange={e => s.set(Number(e.target.value))} style={{ width: '100%', accentColor: s.color }} />
              </div>
            ))}
            <div style={{ background: 'rgba(22,163,74,0.1)', border: '1px solid rgba(22,163,74,0.3)', borderRadius: 'var(--radius-lg)', padding: 14, marginTop: 10 }}>
              <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 2 }}>MAX(₤{simFlat}, ₤{simOutstanding.toLocaleString()} × {simPct}%) + ₤{simInterest} + ₤{simFees} + ₤{simPastDue.toLocaleString()}</div>
              <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 4 }}>= MAX(₤{simFlat}, ₤{(simOutstanding * simPct / 100).toFixed(0)}) + ₤{simInterest} + ₤{simFees} + ₤{simPastDue.toLocaleString()} = ₤{(baseCalc + simInterest + simFees + simPastDue).toFixed(2)}</div>
              <div style={{ fontSize: 28, fontWeight: 800, color: '#16a34a', fontFamily: 'JetBrains Mono' }}>₤{minPay.toFixed(2)}</div>
              <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>Capped at outstanding: ₤{simOutstanding.toLocaleString()}</div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'allocation' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <div className="card">
            <div className="section-title">📊 Payment Allocation Priority</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 14, lineHeight: 1.5 }}>{allocationRules.description}</div>
            {allocationRules.priorityOrder.map(p => (
              <div key={p.priority} style={{ display: 'flex', gap: 12, padding: '10px 0', borderBottom: '1px solid var(--border-subtle)' }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: p.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 800, color: '#fff', flexShrink: 0 }}>{p.priority}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 12, color: p.color }}>{p.component}</div>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)', lineHeight: 1.4 }}>{p.reason}</div>
                </div>
              </div>
            ))}
            <div style={{ marginTop: 12 }}>
              {allocationRules.regulatoryNotes.map((n, i) => (
                <div key={i} style={{ display: 'flex', gap: 6, fontSize: 11, padding: '3px 0', color: 'var(--text-secondary)' }}>
                  <span style={{ color: 'var(--gold-300)' }}>⚠</span><span>{n}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="card">
            <div className="section-title">📋 Worked Example — ₤3,000 Payment</div>
            <div className="table-scroll">
              <table>
                <thead><tr><th>Component</th><th>Owed</th><th>Allocated</th><th>Remaining</th></tr></thead>
                <tbody>
                  {allocationRules.workedExample.components.map(c => (
                    <tr key={c.component}>
                      <td style={{ fontWeight: 600, fontSize: 12 }}>{c.component}</td>
                      <td style={{ fontFamily: 'JetBrains Mono' }}>₤{c.owed.toLocaleString()}</td>
                      <td style={{ fontFamily: 'JetBrains Mono', fontWeight: 700, color: c.allocated > 0 ? '#4ade80' : 'var(--text-muted)' }}>₤{c.allocated.toLocaleString()}</td>
                      <td style={{ fontFamily: 'JetBrains Mono', color: 'var(--text-muted)' }}>₤{c.remaining.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={{ marginTop: 12, padding: '10px 12px', background: 'rgba(22,163,74,0.08)', border: '1px solid rgba(22,163,74,0.2)', borderRadius: 'var(--radius-md)', fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{allocationRules.workedExample.summary}</div>
          </div>
        </div>
      )}

      {activeTab === 'surplus' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
          {surplusHandling.policies.map(sp => (
            <div key={sp.id} className="card" style={{ borderLeft: `4px solid ${sp.color}`, border: sp.isDefault ? `2px solid ${sp.color}` : `1px solid var(--border-subtle)`, borderLeft: `4px solid ${sp.color}` }}>
              <div className="flex justify-between items-start" style={{ marginBottom: 8 }}>
                <div style={{ fontWeight: 700, fontSize: 14, color: sp.color }}>{sp.policy}</div>
                {sp.isDefault && <span style={{ background: '#16a34a22', color: '#4ade80', padding: '2px 8px', borderRadius: 'var(--radius-full)', fontSize: 10, fontWeight: 700 }}>DEFAULT</span>}
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 10 }}>{sp.description}</div>
              <div style={{ background: 'var(--bg-base)', borderRadius: 'var(--radius-sm)', padding: '6px 10px', fontSize: 11 }}>
                <span style={{ color: 'var(--text-muted)' }}>Max Surplus: </span>
                <span style={{ fontWeight: 700, color: sp.color }}>{sp.maxSurplus}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'sequence' && (
        <div style={{ maxWidth: 850 }}>
          <div className="section-title" style={{ marginBottom: 16 }}>10-Step Cycle-End Processing Pipeline</div>
          {cycleEndSequence.map((step, i) => (
            <div key={step.step} style={{ display: 'flex', gap: 16, marginBottom: 12, position: 'relative' }}>
              {i < cycleEndSequence.length - 1 && <div style={{ position: 'absolute', left: 20, top: 50, width: 2, height: 'calc(100% - 14px)', background: 'var(--border-subtle)' }} />}
              <div style={{ width: 40, height: 40, borderRadius: '50%', background: step.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0, zIndex: 1, boxShadow: `0 0 0 3px ${step.color}33` }}>{step.icon}</div>
              <div className="card" style={{ flex: 1, padding: '12px 16px', borderLeft: `3px solid ${step.color}` }}>
                <div className="flex justify-between items-start" style={{ marginBottom: 4 }}>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <span style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: 'var(--text-muted)' }}>Step {step.step}</span>
                    <span style={{ fontWeight: 700, fontSize: 14, color: step.color }}>{step.label}</span>
                  </div>
                  <span style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: 'var(--text-muted)' }}>{step.timing}</span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{step.detail}</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  <div style={{ background: 'var(--bg-base)', borderRadius: 'var(--radius-sm)', padding: '6px 8px' }}>
                    <div style={{ fontSize: 9, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 3 }}>Inputs</div>
                    {step.inputs.map((inp, j) => <div key={j} style={{ fontSize: 10, color: 'var(--text-secondary)', padding: '1px 0' }}>• {inp}</div>)}
                  </div>
                  <div style={{ background: 'var(--bg-base)', borderRadius: 'var(--radius-sm)', padding: '6px 8px' }}>
                    <div style={{ fontSize: 9, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 3 }}>Outputs</div>
                    {step.outputs.map((out, j) => <div key={j} style={{ fontSize: 10, color: '#4ade80', padding: '1px 0' }}>→ {out}</div>)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
