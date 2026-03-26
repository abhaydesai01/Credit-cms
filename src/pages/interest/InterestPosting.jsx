import { useState } from 'react'
import { postingRules, interestAccrualLog, interestStatusRules, interestRateConfig } from '../../data/interestData'
import { InterestModuleNav } from './InterestConfig'

const STATUS_STYLES = {
  ACCRUE:  { bg: 'rgba(21,128,61,0.15)',  color: '#4ade80', label: '✅ ACCRUE'  },
  REDUCED: { bg: 'rgba(2,132,199,0.15)',  color: '#38bdf8', label: '📉 REDUCED' },
  PAUSED:  { bg: 'rgba(124,58,237,0.15)', color: '#a78bfa', label: '⏸ PAUSED'   },
  STOPPED: { bg: 'rgba(220,38,38,0.15)',  color: '#f87171', label: '🛑 STOPPED' },
}
const COMP_COLORS = { PURCHASE: '#3563d4', CASH_ADVANCE: '#dc2626', INSTALMENT: '#7c3aed' }

export default function InterestPosting() {
  const [activeTab, setActiveTab] = useState('posting')
  const [filterProduct, setFilterProduct] = useState('all')
  const [filterWaived, setFilterWaived] = useState('all')

  const products = ['all', ...new Set(interestAccrualLog.map(r => r.product))]
  const filtered = interestAccrualLog.filter(r => {
    const matchProd = filterProduct === 'all' || r.product === filterProduct
    const matchWaived = filterWaived === 'all' || (filterWaived === 'waived' ? r.waived : !r.waived)
    return matchProd && matchWaived
  })

  const totalInterest = filtered.reduce((sum, r) => sum + (r.waived ? 0 : r.interest), 0)
  const totalWaived   = filtered.reduce((sum, r) => sum + (r.waived ? r.interest : 0), 0)

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Interest Posting & Lifecycle</h1>
          <p className="page-subtitle">Cycle-end processing · Posting rules · Status stop/resume · Accrual audit log</p>
        </div>
      </div>

      <InterestModuleNav active="posting" />

      {/* Tabs */}
      <div style={{ display: 'flex', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', overflow: 'hidden', width: 'fit-content', marginBottom: 24 }}>
        {[['posting','📌 Posting Pipeline'],['accrualLog','📋 Accrual Log'],['stopResume','⏸ Stop / Resume Rules']].map(([val, label]) => (
          <button key={val} onClick={() => setActiveTab(val)} style={{ padding: '8px 18px', fontSize: 12, fontWeight: 700, cursor: 'pointer', border: 'none', transition: 'all 0.15s', background: activeTab === val ? 'linear-gradient(135deg, #0ea5e9, #3563d4)' : 'var(--bg-base)', color: activeTab === val ? '#fff' : 'var(--text-secondary)' }}>
            {label}
          </button>
        ))}
      </div>

      {/* ── POSTING PIPELINE ── */}
      {activeTab === 'posting' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 24 }}>
          {/* 8-step pipeline */}
          <div>
            <div className="section-title" style={{ marginBottom: 14 }}>Cycle-End Interest Posting Pipeline</div>
            {postingRules.map((rule, i) => (
              <div key={rule.step} style={{ display: 'flex', gap: 16, marginBottom: 10, position: 'relative' }}>
                {i < postingRules.length - 1 && <div style={{ position: 'absolute', left: 16, top: 40, width: 2, height: 'calc(100% - 10px)', background: 'var(--border-subtle)' }} />}
                <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg, #0ea5e9, #3563d4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 800, color: '#fff', flexShrink: 0, zIndex: 1 }}>{rule.step}</div>
                <div className="card" style={{ flex: 1, padding: '10px 14px' }}>
                  <div style={{ fontWeight: 700, fontSize: 13, color: 'var(--primary-200)', marginBottom: 4 }}>{rule.label}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{rule.detail}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Cycle-end timing + regulatory notes */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="card">
              <div className="section-title">⏰ Batch Timing</div>
              {[
                ['Trigger', '23:59:59 on cut date'],
                ['Runs for', 'All accounts in cut group'],
                ['Window', '23:00 – 02:00'],
                ['Retry on fail', '3× with 15-min gap'],
                ['Reconciliation', 'T+1 morning'],
                ['Parallelism', 'Sharded by cut-group'],
              ].map(([k, v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, padding: '6px 0', borderBottom: '1px solid var(--border-subtle)' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>{k}</span>
                  <span style={{ fontWeight: 700, fontFamily: 'JetBrains Mono', fontSize: 11 }}>{v}</span>
                </div>
              ))}
            </div>

            <div className="card">
              <div className="section-title">📜 Regulatory Notes (CBE)</div>
              {[
                'Interest charges are VAT-exempt per CBE circular 3/2019',
                'Minimum payment must include full interest charge (cannot be deferred)',
                'Interest on interest (compound) is prohibited for retail credit cards',
                'Maximum rate subject to CBE ceiling; current = 42% p.a. for consumer credit',
                'Charged-off accounts must stop accrual per IFRS 9 Stage 3 rules',
                'Grace period must be disclosed in key facts document at onboarding',
              ].map((note, i) => (
                <div key={i} style={{ display: 'flex', gap: 8, fontSize: 11, padding: '5px 0', borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                  <span style={{ color: 'var(--gold-300)', flexShrink: 0 }}>⚠</span>
                  <span>{note}</span>
                </div>
              ))}
            </div>

            <div className="card">
              <div className="section-title">📊 Min Payment Formula</div>
              <div style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: '#4ade80', background: 'var(--bg-base)', padding: '10px 12px', borderRadius: 'var(--radius-md)', lineHeight: 1.8 }}>
                <div>{'MIN_PAY = MAX('}</div>
                <div style={{ paddingLeft: 16 }}>{'flat_minimum,    // e.g. ₤200'}</div>
                <div style={{ paddingLeft: 16 }}>{'outstanding × pct // e.g. 5% of balance'}</div>
                <div>{')'}</div>
                <div style={{ color: '#8b949e', marginTop: 4 }}>{'// Always includes full interest posted'}</div>
                <div style={{ color: '#8b949e' }}>{'// + full fees posted this cycle'}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── ACCRUAL LOG ── */}
      {activeTab === 'accrualLog' && (
        <>
          {/* KPI row */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 20 }}>
            {[
              { label: 'Total Records', value: filtered.length, color: '#3563d4', icon: '📋' },
              { label: 'Total Posted', value: `₤${totalInterest.toFixed(2)}`, color: '#dc2626', icon: '📌' },
              { label: 'Total Waived', value: `₤${totalWaived.toFixed(2)}`, color: '#16a34a', icon: '🎁' },
              { label: 'Waiver Rate', value: filtered.length ? `${Math.round(filtered.filter(r => r.waived).length / filtered.length * 100)}%` : '—', color: '#7c3aed', icon: '📊' },
            ].map(kpi => (
              <div key={kpi.label} className="card" style={{ borderLeft: `4px solid ${kpi.color}` }}>
                <div className="flex items-center gap-2">
                  <span style={{ fontSize: 20 }}>{kpi.icon}</span>
                  <div>
                    <div style={{ fontSize: 18, fontWeight: 800, color: kpi.color }}>{kpi.value}</div>
                    <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{kpi.label}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Filters */}
          <div className="flex gap-3 mb-4" style={{ flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
              {[['all','All'],['waived','Waived'],['posted','Not Waived']].map(([val, label]) => (
                <button key={val} onClick={() => setFilterWaived(val)} style={{ padding: '6px 12px', fontSize: 11, fontWeight: 700, cursor: 'pointer', border: 'none', background: filterWaived === val ? 'var(--primary-400)' : 'var(--bg-base)', color: filterWaived === val ? '#fff' : 'var(--text-secondary)' }}>
                  {label}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
              {products.map(p => (
                <button key={p} onClick={() => setFilterProduct(p)} style={{ padding: '6px 12px', fontSize: 10, fontWeight: 700, cursor: 'pointer', border: 'none', background: filterProduct === p ? 'var(--primary-400)' : 'var(--bg-base)', color: filterProduct === p ? '#fff' : 'var(--text-secondary)' }}>
                  {p === 'all' ? 'All Products' : p.split(' ').slice(-2).join(' ')}
                </button>
              ))}
            </div>
          </div>

          <div className="table-container">
            <div className="table-toolbar">
              <span className="table-title">Interest Accrual Ledger — March 2026 Cut</span>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{filtered.length} entries</span>
            </div>
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>Ref</th>
                    <th>Card</th>
                    <th>Component</th>
                    <th>Product</th>
                    <th>Rate</th>
                    <th>Principal</th>
                    <th>Days</th>
                    <th>Computed</th>
                    <th>Waived</th>
                    <th>Posted</th>
                    <th>Post Date</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(row => (
                    <tr key={row.id}>
                      <td><span style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: 'var(--primary-200)' }}>{row.id}</span></td>
                      <td style={{ fontFamily: 'JetBrains Mono', fontSize: 11 }}>{row.cardId}</td>
                      <td>
                        <span style={{ background: COMP_COLORS[row.component] + '22', color: COMP_COLORS[row.component], padding: '2px 7px', borderRadius: 'var(--radius-full)', fontSize: 10, fontWeight: 700 }}>
                          {row.component.replace('_', ' ')}
                        </span>
                      </td>
                      <td style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{row.product.split(' ').slice(-2).join(' ')}</td>
                      <td style={{ fontFamily: 'JetBrains Mono', fontWeight: 700, color: 'var(--gold-300)' }}>{row.rate}%</td>
                      <td style={{ fontFamily: 'JetBrains Mono', fontWeight: 600 }}>₤{row.principal.toLocaleString()}</td>
                      <td style={{ textAlign: 'center', fontFamily: 'JetBrains Mono' }}>{row.days}</td>
                      <td style={{ fontFamily: 'JetBrains Mono', fontWeight: 700 }}>₤{row.interest.toFixed(2)}</td>
                      <td style={{ textAlign: 'center', fontWeight: 700, fontSize: 13, color: row.waived ? '#4ade80' : 'var(--text-muted)' }}>{row.waived ? '✓' : '—'}</td>
                      <td style={{ fontFamily: 'JetBrains Mono', fontWeight: 700, color: row.waived ? '#4ade80' : '#f87171' }}>
                        {row.waived ? '₤0.00' : `₤${row.interest.toFixed(2)}`}
                      </td>
                      <td style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{row.postDate}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr style={{ background: 'var(--bg-base)' }}>
                    <td colSpan={7} style={{ fontWeight: 700, fontSize: 12 }}>Totals</td>
                    <td style={{ fontFamily: 'JetBrains Mono', fontWeight: 800, color: 'var(--gold-300)' }}>₤{filtered.reduce((s, r) => s + r.interest, 0).toFixed(2)}</td>
                    <td></td>
                    <td style={{ fontFamily: 'JetBrains Mono', fontWeight: 800, color: '#f87171' }}>₤{totalInterest.toFixed(2)}</td>
                    <td></td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </>
      )}

      {/* ── STOP / RESUME ── */}
      {activeTab === 'stopResume' && (
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
            {/* Status decision flow */}
            <div className="card">
              <div className="section-title">🔀 Interest Accrual Decision Tree</div>
              {[
                { check: 'Is status in STOP_STATUSES?',   yes: '🛑 Stop — no accrual', no: 'Continue', yesColor: '#f87171' },
                { check: 'Is status in PAUSE_STATUSES?',  yes: '⏸ Pause — skip cycle', no: 'Continue', yesColor: '#a78bfa' },
                { check: 'Is status PAYMENT_ARRANGEMENT?', yes: '📉 Apply reduced rate', no: 'Continue', yesColor: '#38bdf8' },
                { check: 'Is this component = CASH_ADV?', yes: '💵 From transaction date, no waiver', no: 'Continue', yesColor: '#f97316' },
                { check: 'Start rule = PURCHASE_DATE?',   yes: '📅 Shadow-accrue from tx date', no: 'From next cycle start', yesColor: '#a78bfa' },
                { check: 'Full payment by due date?',     yes: '🎁 Waive all purchase interest', no: '💰 Post interest on full billed amount', yesColor: '#4ade80' },
              ].map((node, i) => (
                <div key={i} style={{ display: 'flex', gap: 12, padding: '8px 0', borderBottom: '1px solid var(--border-subtle)', alignItems: 'flex-start' }}>
                  <span style={{ background: 'var(--primary-400)', color: '#fff', width: 18, height: 18, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, fontWeight: 800, flexShrink: 0, marginTop: 2 }}>{i + 1}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 4 }}>{node.check}</div>
                    <div className="flex gap-2 flex-wrap">
                      <span style={{ background: node.yesColor + '20', color: node.yesColor, padding: '1px 7px', borderRadius: 'var(--radius-sm)', fontSize: 10, fontWeight: 700 }}>YES → {node.yes}</span>
                      <span style={{ background: 'rgba(21,128,61,0.15)', color: '#4ade80', padding: '1px 7px', borderRadius: 'var(--radius-sm)', fontSize: 10, fontWeight: 700 }}>NO → {node.no}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Resume trigger rules */}
            <div className="card">
              <div className="section-title">▶️ Resume Trigger Rules</div>
              {[
                { from: 'PAUSED (Hardship)', trigger: 'End of arrangement period or manual ADMIN action', resumeRate: 'Full rate', color: '#7c3aed' },
                { from: 'PAUSED (Fraud)',    trigger: 'Investigation closed — non-fraud outcome', resumeRate: 'Retroactive if not fraud-confirmed', color: '#d97706' },
                { from: 'REDUCED (Arrangement)', trigger: 'Arrangement complete or breached', resumeRate: 'Full rate on remaining balance', color: '#0284c7' },
                { from: 'STOPPED (Charged-off)', trigger: '⛔ NEVER resumes. Recovery via collections, no new accrual.', resumeRate: 'N/A', color: '#dc2626' },
              ].map(rule => (
                <div key={rule.from} style={{ padding: '10px 12px', border: `1px solid ${rule.color}33`, borderLeft: `4px solid ${rule.color}`, borderRadius: 'var(--radius-md)', marginBottom: 10 }}>
                  <div style={{ fontWeight: 700, fontSize: 12, color: rule.color, marginBottom: 4 }}>FROM: {rule.from}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginBottom: 4 }}><strong style={{ color: 'var(--text-primary)' }}>Trigger:</strong> {rule.trigger}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}><strong style={{ color: 'var(--text-primary)' }}>Resume Rate:</strong> {rule.resumeRate}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Status matrix */}
          <div className="table-container">
            <div className="table-toolbar"><span className="table-title">Account Status × Interest Accrual Matrix</span></div>
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>Account Status</th>
                    <th>Interest Action</th>
                    <th>Purchase</th>
                    <th>Cash Advance</th>
                    <th>Instalment</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  {interestStatusRules.map(rule => {
                    const ss = STATUS_STYLES[rule.interestAction] || STATUS_STYLES.ACCRUE
                    const compStatus = rule.interestAction === 'STOPPED' ? '🛑' : rule.interestAction === 'PAUSED' ? '⏸' : rule.interestAction === 'REDUCED' ? '📉' : '✅'
                    return (
                      <tr key={rule.status}>
                        <td><span className="badge" style={{ background: rule.colour + '20', color: rule.colour, border: `1px solid ${rule.colour}44` }}>{rule.status}</span></td>
                        <td><span style={{ background: ss.bg, color: ss.color, padding: '2px 8px', borderRadius: 'var(--radius-full)', fontSize: 10, fontWeight: 700 }}>{ss.label}</span></td>
                        {['PURCHASE', 'CASH_ADVANCE', 'INSTALMENT'].map(c => (
                          <td key={c} style={{ textAlign: 'center', fontSize: 14 }}>{compStatus}</td>
                        ))}
                        <td style={{ fontSize: 11, color: 'var(--text-secondary)', maxWidth: 260, whiteSpace: 'normal' }}>{rule.description}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
