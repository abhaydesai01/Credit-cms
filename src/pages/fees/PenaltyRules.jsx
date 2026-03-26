import { useState } from 'react'
import { penaltyRules } from '../../data/feeData'
import { FeeModuleNav } from './FeeConfiguration'

export default function PenaltyRules() {
  const [activeRule, setActiveRule] = useState(penaltyRules[0])
  const [simDpd, setSimDpd] = useState(0)

  // Simulate escalation: find which late-payment tier the DPD falls into
  const escalation = penaltyRules[0]
  const currentTier = escalation.tiers.slice().reverse().find(t => simDpd >= t.days) || escalation.tiers[0]

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Penalty Rule Engine</h1>
          <p className="page-subtitle">Min payment miss · Over-limit · Delinquency escalation · Collection fee tiers</p>
        </div>
      </div>

      <FeeModuleNav active="penalties" />

      <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: 20, alignItems: 'start' }}>
        {/* Left nav */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {penaltyRules.map(rule => (
            <div key={rule.id} onClick={() => setActiveRule(rule)}
              style={{ padding: '12px 14px', border: `2px solid ${activeRule.id === rule.id ? rule.color : 'var(--border-subtle)'}`, borderRadius: 'var(--radius-lg)', cursor: 'pointer', background: activeRule.id === rule.id ? rule.color + '12' : 'var(--bg-card)', transition: 'all 0.15s' }}>
              <div style={{ fontWeight: 700, fontSize: 13, color: activeRule.id === rule.id ? rule.color : 'var(--text-primary)', marginBottom: 3 }}>{rule.label}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{rule.category}</div>
            </div>
          ))}
        </div>

        {/* Content */}
        <div>
          {/* Rule header */}
          <div className="card" style={{ borderLeft: `4px solid ${activeRule.color}`, marginBottom: 16 }}>
            <div style={{ fontSize: 9, fontFamily: 'JetBrains Mono', color: 'var(--text-muted)', marginBottom: 3 }}>{activeRule.id} · GL: {activeRule.glCode}</div>
            <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 6 }}>{activeRule.label}</div>
            <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{activeRule.description}</div>
          </div>

          {/* Tiers (late payment escalation + collections) */}
          {activeRule.tiers && (
            <div className="card" style={{ marginBottom: 16 }}>
              <div className="section-title">📈 Escalation Tiers</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 0, position: 'relative' }}>
                {/* Timeline line */}
                <div style={{ position: 'absolute', left: 17, top: 20, bottom: 20, width: 2, background: 'var(--border-subtle)' }} />
                {activeRule.tiers.map((tier, i) => {
                  const isActive = activeRule.id === 'PEN-001' && simDpd >= (tier.days || 0) && (i === activeRule.tiers.length - 1 || simDpd < activeRule.tiers[i + 1]?.days)
                  return (
                    <div key={i} style={{ display: 'flex', gap: 14, padding: '10px 0', position: 'relative' }}>
                      {/* Dot */}
                      <div style={{ width: 12, height: 12, borderRadius: '50%', background: isActive ? activeRule.color : 'var(--border-default)', border: `2px solid ${isActive ? activeRule.color : 'var(--border-default)'}`, zIndex: 1, flexShrink: 0, marginTop: 3, boxShadow: isActive ? `0 0 0 4px ${activeRule.color}33` : undefined, transition: 'all 0.3s' }} />
                      <div style={{ flex: 1, padding: '10px 14px', background: isActive ? activeRule.color + '12' : 'var(--bg-base)', borderRadius: 'var(--radius-md)', border: `1px solid ${isActive ? activeRule.color + '44' : 'transparent'}`, transition: 'all 0.3s' }}>
                        <div className="flex justify-between items-center" style={{ marginBottom: 4 }}>
                          <div style={{ fontWeight: 700, fontSize: 12, color: isActive ? activeRule.color : 'var(--text-primary)' }}>
                            {tier.label || tier.stage}
                          </div>
                          {tier.fee > 0 && (
                            <span style={{ fontFamily: 'JetBrains Mono', fontWeight: 800, fontSize: 14, color: '#f87171' }}>₤{tier.fee}</span>
                          )}
                          {tier.status && (
                            <span style={{ background: tier.status === 'NORMAL' ? 'rgba(21,128,61,0.15)' : tier.status === 'DELINQUENT' ? 'rgba(234,88,12,0.15)' : tier.status === 'SUSPENDED' ? 'rgba(124,58,237,0.15)' : 'rgba(153,27,27,0.15)', color: tier.status === 'NORMAL' ? '#4ade80' : tier.status === 'DELINQUENT' ? '#fb923c' : tier.status === 'SUSPENDED' ? '#a78bfa' : '#f87171', padding: '1px 7px', borderRadius: 'var(--radius-full)', fontSize: 10, fontWeight: 700 }}>{tier.status}</span>
                          )}
                        </div>
                        <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{tier.action}</div>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* DPD Simulator for late payment rule */}
              {activeRule.id === 'PEN-001' && (
                <div style={{ marginTop: 16, padding: '14px 16px', background: 'var(--bg-base)', borderRadius: 'var(--radius-md)' }}>
                  <div className="flex justify-between items-center" style={{ marginBottom: 8 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-secondary)' }}>📅 DPD Simulator</div>
                    <span style={{ fontFamily: 'JetBrains Mono', fontWeight: 800, fontSize: 16, color: activeRule.color }}>{simDpd} DPD</span>
                  </div>
                  <input type="range" min={0} max={200} step={1} value={simDpd} onChange={e => setSimDpd(Number(e.target.value))} style={{ width: '100%', accentColor: activeRule.color }} />
                  <div style={{ marginTop: 10, padding: '10px 12px', background: activeRule.color + '15', border: `1px solid ${activeRule.color}44`, borderRadius: 'var(--radius-md)' }}>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 2 }}>Current Stage</div>
                    <div style={{ fontWeight: 700, color: activeRule.color }}>{currentTier.label}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 3 }}>{currentTier.action}</div>
                    {currentTier.fee > 0 && <div style={{ fontSize: 13, fontWeight: 800, color: '#f87171', marginTop: 4, fontFamily: 'JetBrains Mono' }}>Penalty: ₤{currentTier.fee}</div>}
                  </div>
                </div>
              )}

              {/* Reversal condition */}
              {activeRule.reversalConditions && (
                <div style={{ marginTop: 12, padding: '10px 12px', background: 'rgba(21,128,61,0.06)', border: '1px solid rgba(21,128,61,0.2)', borderRadius: 'var(--radius-md)', fontSize: 12 }}>
                  <span style={{ fontWeight: 700, color: '#4ade80' }}>↩ Reversal: </span>
                  <span style={{ color: 'var(--text-secondary)' }}>{activeRule.reversalConditions}</span>
                </div>
              )}
            </div>
          )}

          {/* Conditions (over-limit, returned payment) */}
          {activeRule.conditions && (
            <div className="card" style={{ marginBottom: 16 }}>
              <div className="section-title">📋 Conditions & Rules</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {activeRule.conditions.map((cond, i) => (
                  <div key={i} style={{ display: 'flex', gap: 10, padding: '8px 12px', background: 'var(--bg-base)', borderRadius: 'var(--radius-md)', fontSize: 12 }}>
                    <span style={{ color: activeRule.color, flexShrink: 0 }}>•</span>
                    <span style={{ color: 'var(--text-secondary)', lineHeight: 1.5 }}>{cond}</span>
                  </div>
                ))}
              </div>
              {activeRule.amount && (
                <div style={{ marginTop: 12, padding: '12px 14px', background: activeRule.color + '12', border: `1px solid ${activeRule.color}33`, borderRadius: 'var(--radius-md)' }}>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Flat Penalty Amount</div>
                  <div style={{ fontSize: 26, fontWeight: 800, color: activeRule.color, fontFamily: 'JetBrains Mono' }}>₤{activeRule.amount}</div>
                </div>
              )}
            </div>
          )}

          {/* Summary metrics */}
          {activeRule.tiers && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
              {[
                { label: 'Max Penalty', value: `₤${Math.max(...activeRule.tiers.map(t => t.fee || t.amount || 0))}`, color: '#f87171' },
                { label: 'Escalation Tiers', value: activeRule.tiers.length, color: 'var(--primary-200)' },
                { label: 'GL Code', value: activeRule.glCode, color: 'var(--text-muted)' },
              ].map(({ label, value, color }) => (
                <div key={label} className="card" style={{ textAlign: 'center', padding: '12px' }}>
                  <div style={{ fontSize: 18, fontWeight: 800, color, fontFamily: 'JetBrains Mono' }}>{value}</div>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>{label}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
