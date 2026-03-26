import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { interestRateConfig, gracePeriodRules, interestStatusRules } from '../../data/interestData'

export function InterestModuleNav({ active }) {
  const navigate = useNavigate()
  const items = [
    { key: 'config',     label: '⚙️ Rate Config',        href: '/interest/config'     },
    { key: 'calculator', label: '🧮 Worked Examples',    href: '/interest/calculator' },
    { key: 'posting',    label: '📌 Posting & Lifecycle', href: '/interest/posting'    },
  ]
  return (
    <div className="flex gap-1 mb-6" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', padding: 4, width: 'fit-content' }}>
      {items.map(item => (
        <button key={item.key} onClick={() => navigate(item.href)}
          style={{ padding: '7px 16px', borderRadius: 'var(--radius-md)', fontSize: 12, fontWeight: 700, cursor: 'pointer', border: 'none', transition: 'all 0.15s', background: active === item.key ? 'linear-gradient(135deg, #0ea5e9, #3563d4)' : 'transparent', color: active === item.key ? '#fff' : 'var(--text-secondary)' }}>
          {item.label}
        </button>
      ))}
    </div>
  )
}

const COMPONENT_COLORS = { PURCHASE: '#3563d4', CASH_ADVANCE: '#dc2626', INSTALMENT: '#7c3aed' }
const START_RULE_LABELS = {
  NEXT_CYCLE_START: { label: 'Product A (Next Cycle)', color: '#3563d4', desc: 'Accrual starts from the next billing cycle start date if not paid in full' },
  PURCHASE_DATE:    { label: 'Product B (Purchase Date)', color: '#7c3aed', desc: 'Shadow accrues from purchase date; materialises if not paid in full by due date' },
  TRANSACTION_DATE: { label: 'Transaction Date', color: '#dc2626', desc: 'Accrual starts from the transaction date — no grace period' },
}

export default function InterestConfig() {
  const [selectedProduct, setSelectedProduct] = useState(interestRateConfig[0])
  const [activeComponent, setActiveComponent] = useState('PURCHASE')

  const comp = selectedProduct.components[activeComponent]
  const startRuleInfo = START_RULE_LABELS[comp?.interestStartRule] || {}

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Interest Calculation Engine</h1>
          <p className="page-subtitle">Per-product · Per-balance-component rate configuration · Grace period logic · Compounding methods</p>
        </div>
      </div>

      <InterestModuleNav active="config" />

      {/* Global rate comparison header */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10, marginBottom: 24 }}>
        {interestRateConfig.map(p => (
          <div key={p.product} onClick={() => setSelectedProduct(p)} className="card"
            style={{ cursor: 'pointer', borderTop: `3px solid ${p.color}`, border: selectedProduct.product === p.product ? `2px solid ${p.color}` : `1px solid var(--border-subtle)`, borderTop: `3px solid ${p.color}`, boxShadow: selectedProduct.product === p.product ? `0 0 0 2px ${p.color}33` : undefined, transition: 'all 0.15s' }}>
            <div style={{ fontSize: 9, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>{p.product.split(' ').slice(0,2).join(' ')}</div>
            <div style={{ fontSize: 9, color: 'var(--text-muted)', marginBottom: 4 }}>{p.product.split(' ').slice(2).join(' ')}</div>
            <div style={{ fontSize: 24, fontWeight: 800, color: p.color, fontFamily: 'JetBrains Mono' }}>{p.annualRate}%</div>
            <div style={{ fontSize: 9, color: 'var(--text-muted)' }}>p.a. purchase rate</div>
            {/* Mini bar */}
            <div style={{ marginTop: 8, height: 3, borderRadius: 2, background: 'var(--bg-base)', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${(p.annualRate / 42) * 100}%`, background: p.color, borderRadius: 2 }} />
            </div>
          </div>
        ))}
      </div>

      {/* Detail: selected product */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
        {/* Component selector + config */}
        <div className="card">
          <div className="section-title">📋 {selectedProduct.product} — Component Configuration</div>
          {/* Component tabs */}
          <div style={{ display: 'flex', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', overflow: 'hidden', marginBottom: 16 }}>
            {Object.keys(selectedProduct.components).map(key => (
              <button key={key} onClick={() => setActiveComponent(key)}
                style={{ flex: 1, padding: '7px 10px', fontSize: 11, fontWeight: 700, cursor: 'pointer', border: 'none', transition: 'all 0.15s', background: activeComponent === key ? (COMPONENT_COLORS[key] || 'var(--primary-400)') : 'var(--bg-base)', color: activeComponent === key ? '#fff' : 'var(--text-secondary)' }}>
                {key.replace('_', ' ')}
              </button>
            ))}
          </div>

          {comp && (
            <>
              {/* Start rule callout */}
              <div style={{ marginBottom: 12, padding: '10px 14px', background: startRuleInfo.color + '12', border: `1px solid ${startRuleInfo.color}33`, borderRadius: 'var(--radius-md)' }}>
                <div style={{ fontWeight: 700, fontSize: 12, color: startRuleInfo.color, marginBottom: 2 }}>{startRuleInfo.label}</div>
                <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{startRuleInfo.desc}</div>
              </div>
              {/* Config rows */}
              {[
                ['Annual Rate', `${comp.annualRate}%`],
                ['Daily Rate', `${(comp.annualRate / 365).toFixed(5)}%`],
                ['Compounding', comp.compoundingMethod],
                ['Interest Start', comp.interestStartRule],
                ['Grace Period', comp.gracePeriodDays ? `${comp.gracePeriodDays} days from ${comp.gracePeriodBasis}` : 'None'],
                ['Waiver Condition', comp.waiverCondition],
                ['Due Date Offset', comp.waiverDueDateOffset ? `${comp.waiverDueDateOffset} days after statement` : '—'],
                ['Partial Pmt Behaviour', comp.partialPaymentBehaviour],
                ['Interest on Interest', comp.interestOnInterest ? 'Yes' : 'No'],
                ['GL Code', comp.glCode],
              ].map(([label, value]) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 0', borderBottom: '1px solid var(--border-subtle)', fontSize: 13, alignItems: 'flex-start' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
                  <span style={{ fontWeight: 600, color: 'var(--text-primary)', textAlign: 'right', maxWidth: '55%', fontSize: 12 }}>{value}</span>
                </div>
              ))}
            </>
          )}
        </div>

        {/* Full product rate matrix */}
        <div className="card">
          <div className="section-title">📊 All Products × All Components — Rate Matrix</div>
          <div className="table-scroll" style={{ marginTop: 0 }}>
            <table style={{ width: '100%' }}>
              <thead>
                <tr>
                  <th style={{ minWidth: 130 }}>Product</th>
                  <th style={{ textAlign: 'center', color: COMPONENT_COLORS.PURCHASE }}>Purchase</th>
                  <th style={{ textAlign: 'center', color: COMPONENT_COLORS.CASH_ADVANCE }}>Cash Adv.</th>
                  <th style={{ textAlign: 'center', color: COMPONENT_COLORS.INSTALMENT }}>Instalment</th>
                  <th style={{ textAlign: 'center' }}>Start Rule</th>
                  <th style={{ textAlign: 'center' }}>Grace</th>
                </tr>
              </thead>
              <tbody>
                {interestRateConfig.map(p => (
                  <tr key={p.product} onClick={() => setSelectedProduct(p)} style={{ cursor: 'pointer', background: selectedProduct.product === p.product ? p.color + '08' : undefined }}>
                    <td>
                      <div style={{ fontWeight: 600, fontSize: 11, color: p.color }}>{p.product.split(' ').slice(0,2).join(' ')}</div>
                      <div style={{ fontSize: 9, color: 'var(--text-muted)' }}>{p.product.split(' ').slice(2).join(' ')}</div>
                    </td>
                    {['PURCHASE', 'CASH_ADVANCE', 'INSTALMENT'].map(c => (
                      <td key={c} style={{ textAlign: 'center', fontFamily: 'JetBrains Mono', fontWeight: 700, fontSize: 13, color: COMPONENT_COLORS[c] }}>
                        {p.components[c]?.annualRate ?? '—'}%
                      </td>
                    ))}
                    <td style={{ textAlign: 'center' }}>
                      <span style={{ fontSize: 9, fontWeight: 700, padding: '2px 6px', borderRadius: 'var(--radius-sm)', background: (START_RULE_LABELS[p.components.PURCHASE?.interestStartRule]?.color || '#64748b') + '1a', color: START_RULE_LABELS[p.components.PURCHASE?.interestStartRule]?.color || '#64748b' }}>
                        {p.components.PURCHASE?.interestStartRule === 'NEXT_CYCLE_START' ? 'Prod A' : 'Prod B'}
                      </span>
                    </td>
                    <td style={{ textAlign: 'center', fontSize: 12, color: 'var(--text-secondary)', fontWeight: 600 }}>{p.components.PURCHASE?.gracePeriodDays}d</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Grace period rules */}
      <div className="section-title" style={{ marginBottom: 12 }}>Grace Period Configuration</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginBottom: 24 }}>
        {gracePeriodRules.map(rule => (
          <div key={rule.name} className="card" style={{ borderLeft: `4px solid ${rule.color}` }}>
            <div style={{ fontWeight: 700, fontSize: 13, color: rule.color, marginBottom: 4 }}>{rule.name}</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 10, lineHeight: 1.5 }}>{rule.description}</div>
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: '#4ade80', background: 'var(--bg-base)', padding: '8px 10px', borderRadius: 'var(--radius-sm)', marginBottom: 10, lineHeight: 1.6 }}>{rule.rule}</div>
            <div style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', marginBottom: 4 }}>Applies to</div>
            {rule.products.map(p => <div key={p} style={{ fontSize: 11, color: 'var(--text-secondary)', padding: '2px 0' }}>• {p}</div>)}
          </div>
        ))}
      </div>

      {/* Interest stop/resume by status */}
      <div className="table-container">
        <div className="table-toolbar"><span className="table-title">Interest Accrual — Account Status Rules</span></div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr><th>Account Status</th><th>Interest Action</th><th>Behaviour Description</th></tr>
            </thead>
            <tbody>
              {interestStatusRules.map(rule => (
                <tr key={rule.status}>
                  <td><span className="badge" style={{ background: rule.colour + '20', color: rule.colour, border: `1px solid ${rule.colour}44` }}>{rule.status}</span></td>
                  <td>
                    <span style={{ fontWeight: 800, fontSize: 12, color: rule.interestAction === 'ACCRUE' ? '#4ade80' : rule.interestAction === 'STOPPED' ? '#f87171' : rule.interestAction === 'PAUSED' ? '#a78bfa' : 'var(--gold-300)' }}>
                      {rule.interestAction === 'ACCRUE' ? '✅ ACCRUE' : rule.interestAction === 'STOPPED' ? '🛑 STOPPED' : rule.interestAction === 'PAUSED' ? '⏸ PAUSED' : '📉 REDUCED'}
                    </span>
                  </td>
                  <td style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{rule.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
