import { useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { feeLifecycleLog, feeCatalog, productFeeConfig } from '../../data/feeData'
import { FeeModuleNav } from './FeeConfiguration'

const STATUS_STYLES = {
  POSTED:   { bg: 'rgba(21,128,61,0.15)',  color: '#4ade80'  },
  WAIVED:   { bg: 'rgba(53,99,212,0.15)',  color: 'var(--primary-200)' },
  REVERSED: { bg: 'rgba(220,38,38,0.15)',  color: '#f87171'  },
  PENDING:  { bg: 'rgba(217,119,6,0.15)',  color: 'var(--gold-300)' },
}

export default function FeeLifecycle() {
  const [activeTab, setActiveTab] = useState('lifecycle')
  const [filterStatus, setFilterStatus] = useState('all')
  const [selectedProduct, setSelectedProduct] = useState(productFeeConfig[2])
  const [waiverModal, setWaiverModal] = useState(null)
  const { register, handleSubmit, reset } = useForm()

  const filtered = feeLifecycleLog.filter(e => filterStatus === 'all' || e.status === filterStatus)

  function feeLabel(code) {
    const f = feeCatalog.find(f => f.code === code)
    return f ? f.label : code
  }

  function handleWaiver(data) {
    toast.success(`Fee waiver for ${feeLabel(waiverModal.feeCode)} (${waiverModal.id}) submitted for Checker approval`)
    setWaiverModal(null)
    reset()
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Fee Lifecycle & Product Configuration</h1>
          <p className="page-subtitle">Fee posting · Waiver · Reversal · Per-product fee configuration matrix</p>
        </div>
      </div>

      <FeeModuleNav active="lifecycle" />

      {/* Tabs */}
      <div style={{ display: 'flex', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', overflow: 'hidden', width: 'fit-content', marginBottom: 24 }}>
        {[['lifecycle','🔄 Fee Lifecycle Log'],['product','⚙️ Product Fee Config'],['calc','📊 Fee Calculation Flow']].map(([val, label]) => (
          <button key={val} onClick={() => setActiveTab(val)} style={{ padding: '8px 18px', fontSize: 12, fontWeight: 700, cursor: 'pointer', border: 'none', transition: 'all 0.15s', background: activeTab === val ? 'var(--gold-400)' : 'var(--bg-base)', color: activeTab === val ? '#0f1629' : 'var(--text-secondary)' }}>
            {label}
          </button>
        ))}
      </div>

      {/* ── FEE LIFECYCLE LOG ── */}
      {activeTab === 'lifecycle' && (
        <>
          {/* Lifecycle stages info */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 20 }}>
            {[
              { stage: '1. Calculate', icon: '🧮', desc: 'Fee engine computes amount based on method + rates. Triggered by event or schedule.', color: '#3563d4' },
              { stage: '2. Post', icon: '📌', desc: 'Amount debited from available limit; ledger entry created; customer notified.', color: '#d97706' },
              { stage: '3. Waive (optional)', icon: '🎁', desc: 'Exemption condition met or CUSTOMER_SVC action. Maker/Checker required above threshold.', color: '#7c3aed' },
              { stage: '4. Reverse (if error)', icon: '↩️', desc: 'Posting error: full reversal credit posted. ADMIN role required; creates offsetting GL entry.', color: '#dc2626' },
            ].map(s => (
              <div key={s.stage} className="card" style={{ borderTop: `3px solid ${s.color}` }}>
                <div style={{ fontSize: 20, marginBottom: 6 }}>{s.icon}</div>
                <div style={{ fontWeight: 700, fontSize: 12, color: s.color, marginBottom: 4 }}>{s.stage}</div>
                <div style={{ fontSize: 11, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{s.desc}</div>
              </div>
            ))}
          </div>

          {/* Filter */}
          <div style={{ display: 'flex', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', overflow: 'hidden', width: 'fit-content', marginBottom: 16 }}>
            {[['all','All'],['POSTED','Posted'],['WAIVED','Waived'],['REVERSED','Reversed']].map(([val, label]) => (
              <button key={val} onClick={() => setFilterStatus(val)} style={{ padding: '7px 14px', fontSize: 11, fontWeight: 700, cursor: 'pointer', border: 'none', transition: 'all 0.15s', background: filterStatus === val ? 'var(--primary-400)' : 'var(--bg-base)', color: filterStatus === val ? '#fff' : 'var(--text-secondary)' }}>
                {label}
              </button>
            ))}
          </div>

          <div className="table-container">
            <div className="table-toolbar">
              <span className="table-title">Fee Ledger Events</span>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{filtered.length} entries</span>
            </div>
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>Ref</th>
                    <th>Fee Type</th>
                    <th>Card</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Posted By</th>
                    <th>Post Date</th>
                    <th>Waived By</th>
                    <th>Reversed By</th>
                    <th>Reason</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(entry => {
                    const ss = STATUS_STYLES[entry.status] || STATUS_STYLES.PENDING
                    return (
                      <tr key={entry.id}>
                        <td><span style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: 'var(--primary-200)' }}>{entry.id}</span></td>
                        <td style={{ fontSize: 12, fontWeight: 600 }}>{feeLabel(entry.feeCode)}</td>
                        <td style={{ fontFamily: 'JetBrains Mono', fontSize: 11 }}>{entry.cardId}</td>
                        <td style={{ fontWeight: 700, fontFamily: 'JetBrains Mono', color: 'var(--gold-300)' }}>₤{entry.amount.toLocaleString()}</td>
                        <td><span style={{ background: ss.bg, color: ss.color, padding: '2px 8px', borderRadius: 'var(--radius-full)', fontSize: 10, fontWeight: 700 }}>{entry.status}</span></td>
                        <td style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{entry.gatBy}</td>
                        <td style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{entry.postDate}</td>
                        <td style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{entry.waivedBy || '—'}</td>
                        <td style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{entry.reversedBy || '—'}</td>
                        <td style={{ fontSize: 11, color: 'var(--text-secondary)', maxWidth: 180, whiteSpace: 'normal' }}>{entry.reason}</td>
                        <td>
                          {entry.status === 'POSTED' && (
                            <div className="flex gap-1">
                              <button className="btn btn-secondary btn-sm" style={{ padding: '3px 8px', fontSize: 10 }} onClick={() => setWaiverModal(entry)}>Waive</button>
                            </div>
                          )}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Waiver modal */}
          {waiverModal && (
            <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
              <div className="card" style={{ width: 420, padding: 24 }}>
                <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>Waive Fee — {waiverModal.id}</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 16 }}>{feeLabel(waiverModal.feeCode)} · ₤{waiverModal.amount.toLocaleString()}</div>
                <form onSubmit={handleSubmit(handleWaiver)}>
                  <div className="form-field" style={{ marginBottom: 12 }}>
                    <label className="form-label">Waiver Reason <span className="required">*</span></label>
                    <div className="select-wrapper">
                      <select className="form-select" {...register('waiverReason', { required: true })}>
                        <option value="">Select reason...</option>
                        <option>First-year waiver (EXM-002)</option>
                        <option>High spender – annual spend threshold met</option>
                        <option>Goodwill gesture – first-time miss</option>
                        <option>Staff card exemption (EXM-007)</option>
                        <option>Posting error – correction</option>
                        <option>Customer dispute – resolved in favour</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-field" style={{ marginBottom: 16 }}>
                    <label className="form-label">Notes</label>
                    <textarea className="form-textarea" rows={2} {...register('notes')} placeholder="Optional additional detail..." />
                  </div>
                  <div style={{ background: 'rgba(200,150,44,0.08)', border: '1px solid rgba(200,150,44,0.2)', borderRadius: 'var(--radius-md)', padding: '8px 12px', fontSize: 11, color: 'var(--text-secondary)', marginBottom: 14 }}>
                    ⚠️ Waiver will enter Maker/Checker queue and require Checker approval.
                  </div>
                  <div className="flex justify-between">
                    <button type="button" className="btn btn-secondary" onClick={() => setWaiverModal(null)}>Cancel</button>
                    <button type="submit" className="btn btn-primary">Submit for Approval</button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </>
      )}

      {/* ── PRODUCT FEE CONFIG ── */}
      {activeTab === 'product' && (
        <div>
          {/* Product selector */}
          <div className="flex gap-2 flex-wrap mb-5">
            {productFeeConfig.map(p => (
              <button key={p.product} onClick={() => setSelectedProduct(p)}
                style={{ padding: '7px 14px', borderRadius: 'var(--radius-full)', fontSize: 11, fontWeight: 700, cursor: 'pointer', border: `2px solid ${selectedProduct.product === p.product ? p.color : 'var(--border-default)'}`, background: selectedProduct.product === p.product ? p.color + '18' : 'var(--bg-card)', color: selectedProduct.product === p.product ? p.color : 'var(--text-secondary)', transition: 'all 0.15s' }}>
                {p.product}
              </button>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 20 }}>
            {/* Fee config table */}
            <div className="table-container">
              <div className="table-toolbar">
                <span className="table-title" style={{ color: selectedProduct.color }}>{selectedProduct.product}</span>
                <div className="flex gap-3">
                  <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Interest: <strong style={{ color: selectedProduct.color }}>{selectedProduct.interestRate}% p.a.</strong></span>
                  <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Grace: <strong style={{ color: selectedProduct.color }}>{selectedProduct.graceDays} days</strong></span>
                </div>
              </div>
              <div className="table-scroll">
                <table>
                  <thead>
                    <tr>
                      <th>Fee Type</th>
                      <th>Enabled</th>
                      <th>Amount / Rate</th>
                      <th>Min Amount</th>
                      <th>Max Amount</th>
                      <th>Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(selectedProduct.fees).map(([feeCode, cfg]) => {
                      const feeDef = feeCatalog.find(f => f.code === feeCode)
                      return (
                        <tr key={feeCode}>
                          <td>
                            <div style={{ fontWeight: 600, fontSize: 12 }}>{feeDef?.label || feeCode}</div>
                            <div style={{ fontSize: 9, fontFamily: 'JetBrains Mono', color: 'var(--text-muted)' }}>{feeCode}</div>
                          </td>
                          <td style={{ textAlign: 'center' }}>
                            <span style={{ fontWeight: 700, fontSize: 14, color: cfg.enabled ? '#4ade80' : '#f87171' }}>{cfg.enabled ? '✓' : '✕'}</span>
                          </td>
                          <td style={{ fontWeight: 700, fontFamily: 'JetBrains Mono', color: 'var(--gold-300)' }}>
                            {cfg.amount !== undefined ? (cfg.amount === 0 ? 'Free' : `₤${cfg.amount}`) : cfg.rate !== undefined ? `${cfg.rate}%` : '—'}
                          </td>
                          <td style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{cfg.min ? `₤${cfg.min}` : '—'}</td>
                          <td style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{cfg.max ? `₤${cfg.max}` : '—'}</td>
                          <td style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                            {cfg.waiverThreshold && `Waiver if annual spend ≥ ₤${cfg.waiverThreshold.toLocaleString()}`}
                            {cfg.freeMonthlyCount && cfg.freeMonthlyCount < 999 && `${cfg.freeMonthlyCount} free/month`}
                            {cfg.freeMonthlyCount >= 999 && 'Unlimited free'}
                            {cfg.optInRequired && 'Opt-in required'}
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Info sidebar */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div className="card" style={{ borderTop: `3px solid ${selectedProduct.color}` }}>
                <div className="section-title">Product Summary</div>
                {[
                  ['Annual Interest', `${selectedProduct.interestRate}% p.a.`],
                  ['Grace Period', `${selectedProduct.graceDays} days`],
                  ['Fees Configured', Object.keys(selectedProduct.fees).length],
                ].map(([k, v]) => (
                  <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, padding: '6px 0', borderBottom: '1px solid var(--border-subtle)' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>{k}</span>
                    <span style={{ fontWeight: 700, color: selectedProduct.color }}>{v}</span>
                  </div>
                ))}
              </div>
              <div className="card">
                <div className="section-title">API Config Endpoint</div>
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: '#4ade80', background: 'var(--bg-base)', padding: '10px 12px', borderRadius: 'var(--radius-md)', lineHeight: 1.7 }}>
                  <div style={{ color: 'var(--text-muted)' }}>GET /api/v1/products/:id/fees</div>
                  <div style={{ color: 'var(--text-muted)' }}>PUT /api/v1/products/:id/fees/:code</div>
                  <div style={{ color: 'var(--text-muted)', marginTop: 6 }}>Request Body (PATCH):</div>
                  <div style={{ color: '#4ade80' }}>{'{ "amount": 300,'}</div>
                  <div style={{ color: '#4ade80' }}>{'  "enabled": true,'}</div>
                  <div style={{ color: '#4ade80' }}>{'  "waiverThreshold": 50000 }'}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── FEE CALCULATION FLOW ── */}
      {activeTab === 'calc' && (
        <div style={{ maxWidth: 800 }}>
          <div className="section-title" style={{ marginBottom: 16 }}>Fee Calculation & Posting Pipeline</div>
          {[
            { n: 1, icon: '⚡', color: '#d97706', title: 'Trigger Detection', detail: 'System event or schedule fires. Fee engine determines if a fee applies to the event type and card product.' },
            { n: 2, icon: '📋', color: '#3563d4', title: 'Product Fee Lookup', detail: 'Fetch fee configuration for the card\'s product (amount, enabled flag, method). Check if fee is enabled for this product.' },
            { n: 3, icon: '🔍', color: '#7c3aed', title: 'Exemption Check', detail: 'Run exemption engine: profile type → issuing year → spend threshold → transaction count → specific card list. First matching exemption wins.' },
            { n: 4, icon: '🧮', color: '#0284c7', title: 'Amount Calculation', detail: 'Fixed: use flat amount. Percentage: multiply by transaction/balance amount. Hybrid: MAX(flat, percentage). Apply VAT = amount × (1 + vatRate).' },
            { n: 5, icon: '📌', color: '#d97706', title: 'Fee Posting', detail: 'Create ledger entry. Debit Outstanding Balance. Credit GL income account. Reduce Available Limit accordingly. Store audit record.' },
            { n: 6, icon: '📱', color: '#16a34a', title: 'Customer Notification', detail: 'Send SMS/email with fee description and amount. Include due date for fee charges if applicable.' },
            { n: 7, icon: '🎁', color: '#7c3aed', title: 'Waiver (if applicable)', detail: 'Exemption or customer request. Operations creates waiver record. Maker/Checker approval for amounts above threshold. Reversing credit entry posted.' },
            { n: 8, icon: '📋', color: '#475569', title: 'Statement Inclusion', detail: 'All fee postings appear on the monthly statement with description and GL reference. Included in minimum payment calculation.' },
          ].map((step, i) => (
            <div key={step.n} style={{ display: 'flex', gap: 14, marginBottom: 12, position: 'relative' }}>
              {i < 7 && <div style={{ position: 'absolute', left: 16, top: 40, width: 2, height: 'calc(100% - 10px)', background: 'var(--border-subtle)' }} />}
              <div style={{ width: 32, height: 32, borderRadius: '50%', background: step.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, flexShrink: 0, zIndex: 1 }}>{step.icon}</div>
              <div className="card" style={{ flex: 1, padding: '10px 14px', borderLeft: `3px solid ${step.color}` }}>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 4 }}>
                  <span style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: 'var(--text-muted)' }}>Step {step.n}</span>
                  <span style={{ fontWeight: 700, fontSize: 13, color: step.color }}>{step.title}</span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{step.detail}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
