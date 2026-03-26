import { useState } from 'react'
import { balanceComponents, txBalanceMatrix, surplusPolicies, transactionTypes } from '../../data/transactionData'
import { TxModuleNav } from './TransactionCatalogue'

export default function BalanceComponents() {
  const [activePolicy, setActivePolicy] = useState('HOLD_RESERVE')
  const [simOutstanding, setSimOutstanding] = useState(32000)
  const [simBlocked, setSimBlocked] = useState(3500)
  const [simSurplus, setSimSurplus] = useState(0)
  const creditLimit = 100000

  const availableLimit = creditLimit - simOutstanding - simBlocked + (activePolicy === 'HOLD_RESERVE' ? simSurplus : 0)
  const utilPct = Math.round((simOutstanding / creditLimit) * 100)

  function txLabel(code) {
    const t = transactionTypes.find(t => t.code === code)
    return t ? `${t.icon} ${t.label}` : code
  }
  function impactColor(val) {
    if (val.startsWith('↑')) return '#f87171'
    if (val.startsWith('↓')) return '#4ade80'
    if (val === '—') return 'var(--text-muted)'
    return 'var(--gold-300)'
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Balance Component Map</h1>
          <p className="page-subtitle">Real-time balance ledger, per-transaction effects, and surplus amount handling</p>
        </div>
      </div>

      <TxModuleNav active="balance" />

      {/* Balance anatomy + live simulator */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 20, marginBottom: 24 }}>
        {/* Anatomy */}
        <div className="card">
          <div className="section-title">🏛️ Balance Component Anatomy</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {balanceComponents.map(bc => (
              <div key={bc.code} style={{ borderLeft: `4px solid ${bc.color}`, paddingLeft: 14 }}>
                <div className="flex justify-between items-center" style={{ marginBottom: 4 }}>
                  <div style={{ fontWeight: 700, color: bc.color, fontSize: 14 }}>{bc.label}</div>
                  <span style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: 'var(--text-muted)', background: 'var(--bg-base)', padding: '1px 7px', borderRadius: 'var(--radius-full)' }}>{bc.code}</span>
                </div>
                <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: 4 }}>{bc.description}</p>
                {bc.formula && (
                  <div style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: bc.color, background: bc.color + '11', padding: '4px 8px', borderRadius: 'var(--radius-sm)' }}>
                    = {bc.formula}
                  </div>
                )}
                {bc.updatedBy && (
                  <div style={{ marginTop: 6, display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                    {bc.updatedBy.map(u => (
                      <span key={u} style={{ background: 'var(--bg-base)', border: '1px solid var(--border-default)', padding: '1px 6px', borderRadius: 'var(--radius-sm)', fontSize: 9, color: 'var(--text-muted)', fontWeight: 600 }}>{u}</span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Live balance simulator */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="card">
            <div className="section-title">🧮 Live Balance Simulator</div>
            <div style={{ marginBottom: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>
                <span>Credit Limit (fixed)</span><span style={{ fontWeight: 700 }}>₤{creditLimit.toLocaleString()}</span>
              </div>
              {[
                { label: 'Outstanding Balance', val: simOutstanding, set: setSimOutstanding, max: creditLimit, color: '#dc2626' },
                { label: 'Blocked Amount', val: simBlocked, set: setSimBlocked, max: 20000, color: '#d97706' },
                { label: 'Surplus Amount', val: simSurplus, set: setSimSurplus, max: 20000, color: '#7c3aed' },
              ].map(({ label, val, set, max, color }) => (
                <div key={label} style={{ marginBottom: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 4 }}>
                    <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
                    <span style={{ fontWeight: 700, color, fontFamily: 'JetBrains Mono' }}>₤{val.toLocaleString()}</span>
                  </div>
                  <input type="range" min={0} max={max} step={500} value={val} onChange={e => set(Number(e.target.value))}
                    style={{ width: '100%', accentColor: color }} />
                </div>
              ))}
            </div>

            {/* Computed available limit */}
            <div style={{ background: availableLimit > 0 ? 'rgba(21,128,61,0.08)' : 'rgba(185,28,28,0.08)', border: `1px solid ${availableLimit > 0 ? 'rgba(21,128,61,0.25)' : 'rgba(185,28,28,0.3)'}`, borderRadius: 'var(--radius-md)', padding: '12px 14px' }}>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>
                = ₤{creditLimit.toLocaleString()} − ₤{simOutstanding.toLocaleString()} − ₤{simBlocked.toLocaleString()} {activePolicy === 'HOLD_RESERVE' ? `+ ₤${simSurplus.toLocaleString()} surplus` : ''}
              </div>
              <div style={{ fontSize: 18, fontWeight: 800, color: availableLimit > 0 ? '#4ade80' : '#f87171', fontFamily: 'JetBrains Mono' }}>
                Available: ₤{Math.max(0, availableLimit).toLocaleString()}
              </div>
              {availableLimit < 0 && <div style={{ fontSize: 11, color: '#f87171', marginTop: 4 }}>⛔ Credit limit would be exceeded</div>}
            </div>

            <div style={{ marginTop: 12 }}>
              <div className="limit-gauge-bar">
                <div className={`limit-gauge-fill ${utilPct >= 90 ? 'high' : utilPct >= 70 ? 'medium' : 'low'}`} style={{ width: `${Math.min(100, utilPct)}%` }} />
              </div>
              <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 3, textAlign: 'center' }}>Utilisation: {utilPct}%</div>
            </div>
          </div>

          {/* Surplus policy selector */}
          <div className="card">
            <div className="section-title">♻️ Surplus Usage Policy</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {surplusPolicies.map(p => (
                <div key={p.code} onClick={() => setActivePolicy(p.code)}
                  style={{ padding: '10px 12px', border: `2px solid ${activePolicy === p.code ? 'var(--primary-400)' : 'var(--border-subtle)'}`, borderRadius: 'var(--radius-md)', cursor: 'pointer', background: activePolicy === p.code ? 'rgba(53,99,212,0.06)' : 'var(--bg-base)', transition: 'all 0.15s' }}>
                  <div className="flex justify-between items-center" style={{ marginBottom: 3 }}>
                    <span style={{ fontWeight: 700, fontSize: 12, color: activePolicy === p.code ? 'var(--primary-200)' : 'var(--text-primary)' }}>{p.label}</span>
                    <div className="flex gap-2">
                      {p.default && <span style={{ background: 'rgba(21,128,61,0.15)', color: '#4ade80', padding: '1px 6px', borderRadius: 'var(--radius-full)', fontSize: 9, fontWeight: 700 }}>DEFAULT</span>}
                      <span style={{ background: 'var(--bg-card)', padding: '1px 6px', borderRadius: 'var(--radius-full)', fontSize: 9, color: 'var(--text-muted)' }}>Risk: {p.riskLevel}</span>
                    </div>
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginBottom: 4 }}>{p.description}</div>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)', fontStyle: 'italic' }}>{p.example}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Per-transaction balance impact matrix */}
      <div className="table-container">
        <div className="table-toolbar">
          <span className="table-title">Per-Transaction Balance Impact Matrix</span>
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>↑ = Increases · ↓ = Decreases · — = No change</span>
        </div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Transaction Type</th>
                <th style={{ textAlign: 'center' }}>Credit Limit</th>
                <th style={{ textAlign: 'center' }}>Outstanding Balance</th>
                <th style={{ textAlign: 'center' }}>Blocked / Hold Amt.</th>
                <th style={{ textAlign: 'center' }}>Available Limit</th>
                <th style={{ textAlign: 'center' }}>Surplus Amount</th>
                <th>Interest Impact</th>
              </tr>
            </thead>
            <tbody>
              {txBalanceMatrix.map(row => (
                <tr key={row.txType}>
                  <td>
                    <div style={{ fontWeight: 600, fontSize: 13 }}>{txLabel(row.txType)}</div>
                    <div style={{ fontSize: 9, fontFamily: 'JetBrains Mono', color: 'var(--text-muted)' }}>{row.txType}</div>
                  </td>
                  {[row.creditLimit, row.outstanding, row.blocked, row.available, row.surplus].map((val, i) => (
                    <td key={i} style={{ textAlign: 'center', fontWeight: 700, fontFamily: 'JetBrains Mono', fontSize: 13, color: impactColor(val), whiteSpace: 'nowrap' }}>{val}</td>
                  ))}
                  <td style={{ fontSize: 12, color: 'var(--text-secondary)', maxWidth: 200, whiteSpace: 'normal' }}>{row.interestImpact}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
