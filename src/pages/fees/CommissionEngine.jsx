import { useState } from 'react'
import { commissionRules, exemptionConditions, productFeeConfig } from '../../data/feeData'
import { FeeModuleNav } from './FeeConfiguration'

const DIRECTION_COLORS = { Income: '#16a34a', Cost: '#dc2626' }
const COND_TYPE_COLORS = { 'Profile Type': '#7c3aed', 'Issuing Year': '#3563d4', 'Accumulated Amount': '#d97706', 'Transaction Count': '#0284c7', 'Specific Card Numbers': '#dc2626', 'Transaction Count / Life History': '#ea580c' }

export default function CommissionEngine() {
  const [activeProduct, setActiveProduct] = useState(productFeeConfig[2]) // Visa Platinum default
  const [activeExemption, setActiveExemption] = useState(null)

  // Live interest calculator
  const [outstandingBalance, setOutstandingBalance] = useState(25000)
  const [daysInMonth, setDaysInMonth] = useState(30)
  const dailyRate = activeProduct.interestRate / 100 / 365
  const monthlyInterest = outstandingBalance * dailyRate * daysInMonth
  const effectiveMonthly = (activeProduct.interestRate / 12).toFixed(2)

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Commission Calculation Engine</h1>
          <p className="page-subtitle">Fixed · Percentage · Hybrid commission methods · Exemption framework · Interest calculator</p>
        </div>
      </div>

      <FeeModuleNav active="commission" />

      {/* Commission Rules */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 14, marginBottom: 28 }}>
        {commissionRules.map(rule => (
          <div key={rule.id} className="card" style={{ borderLeft: `4px solid ${DIRECTION_COLORS[rule.direction]}` }}>
            <div className="flex justify-between items-start" style={{ marginBottom: 10 }}>
              <div>
                <div style={{ fontSize: 9, fontFamily: 'JetBrains Mono', color: 'var(--text-muted)', marginBottom: 3 }}>{rule.id} · GL: {rule.glCode}</div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{rule.label}</div>
              </div>
              <div className="flex gap-2">
                <span style={{ background: DIRECTION_COLORS[rule.direction] + '22', color: DIRECTION_COLORS[rule.direction], padding: '3px 9px', borderRadius: 'var(--radius-full)', fontSize: 11, fontWeight: 700 }}>
                  {rule.direction === 'Income' ? '↗ Income' : '↙ Cost'}
                </span>
                <span style={{ background: 'var(--bg-base)', border: '1px solid var(--border-default)', padding: '3px 9px', borderRadius: 'var(--radius-full)', fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)' }}>
                  {rule.calcMethod}
                </span>
              </div>
            </div>

            {/* Rate display */}
            <div style={{ background: 'var(--bg-base)', borderRadius: 'var(--radius-md)', padding: '10px 14px', marginBottom: 12 }}>
              <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 3 }}>BASIS</div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{rule.basis}</div>
              {rule.rate !== null && (
                <div style={{ fontSize: 24, fontWeight: 800, color: DIRECTION_COLORS[rule.direction], fontFamily: 'JetBrains Mono', marginTop: 6 }}>
                  {rule.rate}%
                </div>
              )}
              {rule.productRates && (
                <div style={{ marginTop: 6 }}>
                  {Object.entries(rule.productRates).map(([prod, rate]) => (
                    <div key={prod} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, padding: '3px 0', borderTop: '1px solid var(--border-subtle)' }}>
                      <span style={{ color: 'var(--text-secondary)' }}>{prod.split(' ').slice(-2).join(' ')}</span>
                      <span style={{ fontWeight: 700, color: DIRECTION_COLORS[rule.direction] }}>{rate}% p.a.</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Applicable TX Types */}
            <div style={{ marginBottom: 10 }}>
              <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 4 }}>Applicable To</div>
              <div className="flex gap-1 flex-wrap">
                {rule.applicableTxTypes.map(t => <span key={t} style={{ background: 'rgba(53,99,212,0.1)', color: 'var(--primary-200)', padding: '1px 6px', borderRadius: 'var(--radius-sm)', fontSize: 9, fontWeight: 600 }}>{t.replace(/_/g,' ')}</span>)}
              </div>
            </div>

            {/* Conditional rules */}
            {rule.conditionalRules?.length > 0 && (
              <div>
                <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 4 }}>Conditional Rates</div>
                {rule.conditionalRules.map((cr, i) => (
                  <div key={i} style={{ display: 'flex', gap: 8, padding: '5px 10px', background: 'rgba(217,119,6,0.07)', border: '1px solid rgba(217,119,6,0.15)', borderRadius: 'var(--radius-sm)', marginBottom: 4, fontSize: 11 }}>
                    <span style={{ color: 'var(--gold-300)', flexShrink: 0, fontWeight: 700 }}>{cr.rate}%</span>
                    <span style={{ color: 'var(--text-secondary)' }}>{cr.description} <span style={{ color: 'var(--text-muted)' }}>({cr.condition})</span></span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Interest Calculator + Product Selector */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 28 }}>
        <div className="card">
          <div className="section-title">📊 Live Interest Calculator</div>
          {/* Product selector */}
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 6 }}>Select Product</div>
            <div className="flex gap-2 flex-wrap">
              {productFeeConfig.map(p => (
                <button key={p.product} onClick={() => setActiveProduct(p)}
                  style={{ padding: '4px 10px', borderRadius: 'var(--radius-full)', fontSize: 10, fontWeight: 700, cursor: 'pointer', border: 'none', background: activeProduct.product === p.product ? p.color : 'var(--bg-base)', color: activeProduct.product === p.product ? '#fff' : 'var(--text-secondary)', border: `1px solid ${activeProduct.product === p.product ? p.color : 'var(--border-default)'}`, transition: 'all 0.15s' }}>
                  {p.product.split(' ').slice(-2).join(' ')}
                </button>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 4 }}>
                <span style={{ color: 'var(--text-secondary)' }}>Outstanding Balance</span>
                <span style={{ fontWeight: 700, fontFamily: 'JetBrains Mono' }}>₤{outstandingBalance.toLocaleString()}</span>
              </div>
              <input type="range" min={1000} max={500000} step={1000} value={outstandingBalance} onChange={e => setOutstandingBalance(Number(e.target.value))} style={{ width: '100%', accentColor: activeProduct.color }} />
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 4 }}>
                <span style={{ color: 'var(--text-secondary)' }}>Days in Billing Period</span>
                <span style={{ fontWeight: 700, fontFamily: 'JetBrains Mono' }}>{daysInMonth} days</span>
              </div>
              <input type="range" min={1} max={31} step={1} value={daysInMonth} onChange={e => setDaysInMonth(Number(e.target.value))} style={{ width: '100%', accentColor: activeProduct.color }} />
            </div>
          </div>
          <div style={{ background: activeProduct.color + '18', border: `1px solid ${activeProduct.color}44`, borderRadius: 'var(--radius-lg)', padding: '14px 16px' }}>
            <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 4 }}>
              Formula: ₤{outstandingBalance.toLocaleString()} × ({activeProduct.interestRate}% ÷ 365) × {daysInMonth} days
            </div>
            <div style={{ fontSize: 24, fontWeight: 800, color: activeProduct.color, fontFamily: 'JetBrains Mono' }}>
              ₤{monthlyInterest.toFixed(2)}
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginTop: 4 }}>Estimated interest charge · Annual Rate: {activeProduct.interestRate}% · Monthly: {effectiveMonthly}%</div>
          </div>
        </div>

        {/* Exemption framework */}
        <div className="card">
          <div className="section-title">🎁 Exemption Conditions</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {exemptionConditions.map(ex => (
              <div key={ex.id} onClick={() => setActiveExemption(activeExemption?.id === ex.id ? null : ex)}
                style={{ padding: '10px 12px', border: `1px solid ${activeExemption?.id === ex.id ? 'var(--gold-300)' : 'var(--border-subtle)'}`, borderRadius: 'var(--radius-md)', cursor: 'pointer', background: activeExemption?.id === ex.id ? 'rgba(200,150,44,0.07)' : 'var(--bg-base)', transition: 'all 0.15s' }}>
                <div className="flex justify-between items-center" style={{ marginBottom: 2 }}>
                  <div style={{ fontWeight: 700, fontSize: 12, color: activeExemption?.id === ex.id ? 'var(--gold-300)' : 'var(--text-primary)' }}>{ex.label}</div>
                  <div className="flex gap-2">
                    <span style={{ background: (COND_TYPE_COLORS[ex.conditionType] || '#64748b') + '22', color: COND_TYPE_COLORS[ex.conditionType] || '#64748b', padding: '1px 6px', borderRadius: 'var(--radius-full)', fontSize: 9, fontWeight: 700 }}>{ex.conditionType}</span>
                    {ex.autoApply && <span style={{ background: 'rgba(21,128,61,0.15)', color: '#4ade80', padding: '1px 6px', borderRadius: 'var(--radius-full)', fontSize: 9, fontWeight: 700 }}>Auto</span>}
                    {ex.requiresMC && <span style={{ background: 'rgba(200,150,44,0.15)', color: 'var(--gold-300)', padding: '1px 6px', borderRadius: 'var(--radius-full)', fontSize: 9, fontWeight: 700 }}>M/C</span>}
                  </div>
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{ex.description}</div>
                {activeExemption?.id === ex.id && (
                  <div style={{ marginTop: 8, borderTop: '1px solid var(--border-default)', paddingTop: 8 }}>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'JetBrains Mono', marginBottom: 4 }}>CONDITION: {ex.condition}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginBottom: 4 }}>Applies to: {ex.appliesToFees.join(', ')}</div>
                    <div style={{ fontSize: 11 }}><span style={{ color: 'var(--text-muted)' }}>Period: </span><span style={{ fontWeight: 600 }}>{ex.exemptionPeriod}</span></div>
                    {ex.threshold && (
                      <div style={{ marginTop: 6 }}>
                        <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 3 }}>Spend Thresholds</div>
                        {Object.entries(ex.threshold).map(([prod, amount]) => (
                          <div key={prod} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, padding: '2px 0', borderTop: '1px solid var(--border-subtle)' }}>
                            <span style={{ color: 'var(--text-secondary)' }}>{prod.split(' ').slice(-2).join(' ')}</span>
                            <span style={{ fontWeight: 700, color: 'var(--gold-300)' }}>≥ ₤{amount.toLocaleString()}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
