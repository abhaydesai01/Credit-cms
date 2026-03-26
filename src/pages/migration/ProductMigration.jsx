import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { migrationTypes, triggerConditions, validationRules, balanceMigration, interestRecalculation, feeTransition } from '../../data/upgradeData'

export function MigrationModuleNav({ active }) {
  const navigate = useNavigate()
  const items = [
    { key: 'migration', label: '🔀 Migration Rules',   href: '/migration/rules' },
    { key: 'workflow',  label: '📋 Workflow & Audit', href: '/migration/workflow' },
  ]
  return (
    <div className="flex gap-1 mb-6" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', padding: 4, width: 'fit-content' }}>
      {items.map(item => (
        <button key={item.key} onClick={() => navigate(item.href)}
          style={{ padding: '7px 16px', borderRadius: 'var(--radius-md)', fontSize: 12, fontWeight: 700, cursor: 'pointer', border: 'none', transition: 'all 0.15s', background: active === item.key ? 'linear-gradient(135deg, #7c3aed, #5b21b6)' : 'transparent', color: active === item.key ? '#fff' : 'var(--text-secondary)' }}>
          {item.label}
        </button>
      ))}
    </div>
  )
}

export default function ProductMigration() {
  const [activeTab, setActiveTab] = useState('triggers')

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Card Product Upgrade / Downgrade</h1>
          <p className="page-subtitle">Triggers · Validation · Balance migration · Interest recalculation · Fee transition</p>
        </div>
      </div>
      <MigrationModuleNav active="migration" />

      <div style={{ display: 'flex', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', overflow: 'hidden', width: 'fit-content', marginBottom: 24 }}>
        {[['triggers','⚡ Triggers'],['validation','🛡️ Validation'],['balance','💰 Balance Migration'],['interest','📐 Interest Recalc'],['fees','💳 Fee Transition']].map(([v,l]) => (
          <button key={v} onClick={() => setActiveTab(v)} style={{ padding: '8px 14px', fontSize: 11, fontWeight: 700, cursor: 'pointer', border: 'none', transition: 'all 0.15s', background: activeTab === v ? 'linear-gradient(135deg, #7c3aed, #5b21b6)' : 'var(--bg-base)', color: activeTab === v ? '#fff' : 'var(--text-secondary)' }}>{l}</button>
        ))}
      </div>

      {/* ── TRIGGERS ── */}
      {activeTab === 'triggers' && (
        <div>
          {/* Migration type cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 20 }}>
            {migrationTypes.map(t => (
              <div key={t.id} className="card" style={{ borderTop: `4px solid ${t.color}`, textAlign: 'center' }}>
                <div style={{ fontSize: 32, marginBottom: 4 }}>{t.icon}</div>
                <div style={{ fontWeight: 800, fontSize: 16, color: t.color }}>{t.label}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4, lineHeight: 1.4 }}>{t.description}</div>
              </div>
            ))}
          </div>
          <div className="table-container">
            <div className="table-toolbar"><span className="table-title">Trigger Conditions — Upgrade / Downgrade / Lateral</span></div>
            <div className="table-scroll">
              <table>
                <thead><tr><th>ID</th><th>Type</th><th>Trigger</th><th>Channel</th><th>Condition</th><th>Auto</th><th>Approval</th></tr></thead>
                <tbody>
                  {triggerConditions.map(t => (
                    <tr key={t.id}>
                      <td style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: 'var(--text-muted)' }}>{t.id}</td>
                      <td><span style={{ background: t.color + '20', color: t.color, padding: '2px 8px', borderRadius: 'var(--radius-full)', fontSize: 10, fontWeight: 700 }}>{t.icon} {t.type}</span></td>
                      <td style={{ fontWeight: 600, fontSize: 12 }}>{t.trigger}</td>
                      <td style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{t.channel}</td>
                      <td style={{ fontSize: 11, color: 'var(--text-secondary)', maxWidth: 260 }}>{t.condition}</td>
                      <td style={{ textAlign: 'center', fontSize: 13 }}>{t.autoTriggered ? '🤖' : '👤'}</td>
                      <td style={{ textAlign: 'center', fontSize: 13 }}>{t.requiresApproval ? '✅' : '⚡'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ── VALIDATION ── */}
      {activeTab === 'validation' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
          {validationRules.map(v => (
            <div key={v.id} className="card" style={{ borderLeft: `4px solid ${v.severity === 'BLOCK' ? '#dc2626' : '#d97706'}` }}>
              <div className="flex justify-between items-start" style={{ marginBottom: 4 }}>
                <div className="flex items-center gap-2">
                  <span style={{ fontSize: 18 }}>{v.icon}</span>
                  <span style={{ fontWeight: 700, fontSize: 13 }}>{v.rule}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span style={{ fontFamily: 'JetBrains Mono', fontSize: 9, color: 'var(--text-muted)' }}>{v.id}</span>
                  <span style={{ background: v.severity === 'BLOCK' ? '#dc262622' : '#d9770622', color: v.severity === 'BLOCK' ? '#f87171' : '#d97706', padding: '2px 6px', borderRadius: 'var(--radius-full)', fontSize: 9, fontWeight: 700 }}>{v.severity}</span>
                </div>
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{v.detail}</div>
            </div>
          ))}
        </div>
      )}

      {/* ── BALANCE MIGRATION ── */}
      {activeTab === 'balance' && (
        <div>
          <div className="card" style={{ marginBottom: 16 }}>
            <div className="section-title">💰 Balance Component Migration Logic</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 14 }}>{balanceMigration.description}</div>
            {balanceMigration.components.map(c => (
              <div key={c.component} style={{ display: 'flex', gap: 12, padding: '8px 0', borderBottom: '1px solid var(--border-subtle)' }}>
                <span style={{ background: c.color + '20', color: c.color, padding: '3px 10px', borderRadius: 'var(--radius-md)', fontSize: 10, fontWeight: 700, flexShrink: 0, height: 'fit-content' }}>{c.action}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 12, color: c.color }}>{c.component}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.4 }}>{c.detail}</div>
                </div>
              </div>
            ))}
          </div>
          {/* Worked example */}
          <div className="card" style={{ borderTop: '3px solid #7c3aed' }}>
            <div className="section-title">📋 Worked Example — {balanceMigration.workedExample.customer}</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 10 }}>
              {balanceMigration.workedExample.fromProduct} → {balanceMigration.workedExample.toProduct} · Migration: {balanceMigration.workedExample.migrationDate}
            </div>
            <div className="table-scroll">
              <table>
                <thead><tr><th>Component</th><th>Old Balance</th><th>Transferred</th><th>Note</th></tr></thead>
                <tbody>
                  {balanceMigration.workedExample.components.map(c => (
                    <tr key={c.component} style={{ fontWeight: c.component === 'Total' ? 700 : 400, background: c.component === 'Total' ? 'rgba(124,58,237,0.05)' : undefined }}>
                      <td style={{ fontWeight: 600, fontSize: 12, color: c.component === 'Total' ? '#7c3aed' : 'var(--text-primary)' }}>{c.component}</td>
                      <td style={{ fontFamily: 'JetBrains Mono' }}>₤{c.oldBalance.toLocaleString()}</td>
                      <td style={{ fontFamily: 'JetBrains Mono', fontWeight: 700, color: '#4ade80' }}>₤{c.transferred.toLocaleString()}</td>
                      <td style={{ fontSize: 11, color: 'var(--text-muted)' }}>{c.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ── INTEREST RECALC ── */}
      {activeTab === 'interest' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20 }}>
          <div>
            <div className="card" style={{ marginBottom: 16 }}>
              <div className="section-title">📐 Interest Recalculation Pipeline</div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 14 }}>{interestRecalculation.description}</div>
              {interestRecalculation.steps.map((s, i) => (
                <div key={s.step} style={{ display: 'flex', gap: 12, padding: '8px 0', borderBottom: i < interestRecalculation.steps.length - 1 ? '1px solid var(--border-subtle)' : 'none' }}>
                  <div style={{ width: 30, height: 30, borderRadius: '50%', background: s.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, flexShrink: 0 }}>{s.icon}</div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: 'var(--text-muted)' }}>Step {s.step}</span>
                      <span style={{ fontWeight: 700, fontSize: 12, color: s.color }}>{s.label}</span>
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.4 }}>{s.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="card">
            <div className="section-title">📊 Rate Comparison</div>
            <div className="table-scroll">
              <table>
                <thead><tr><th>Component</th><th style={{ color: '#3563d4' }}>Classic</th><th style={{ color: '#d97706' }}>Gold</th><th style={{ color: '#7c3aed' }}>Platinum</th></tr></thead>
                <tbody>
                  {interestRecalculation.rateComparison.map(r => (
                    <tr key={r.component}>
                      <td style={{ fontWeight: 600, fontSize: 11 }}>{r.component}</td>
                      <td style={{ fontFamily: 'JetBrains Mono', color: '#3563d4' }}>{r.classic}</td>
                      <td style={{ fontFamily: 'JetBrains Mono', color: '#d97706' }}>{r.gold}</td>
                      <td style={{ fontFamily: 'JetBrains Mono', color: '#7c3aed', fontWeight: 700 }}>{r.platinum}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={{ marginTop: 10, padding: 8, background: 'rgba(22,163,74,0.08)', borderRadius: 'var(--radius-sm)', fontSize: 10, color: '#4ade80', lineHeight: 1.5 }}>
              💡 Upgrade benefits: lower rates applied from migration date. Old higher rates only apply to pre-migration accrual.
            </div>
          </div>
        </div>
      )}

      {/* ── FEE TRANSITION ── */}
      {activeTab === 'fees' && (
        <div>
          <div className="card" style={{ marginBottom: 16 }}>
            <div className="section-title">💳 Fee & Commission Transition Rules</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 14 }}>{feeTransition.description}</div>
            {feeTransition.rules.map(r => (
              <div key={r.id} style={{ display: 'flex', gap: 12, padding: '8px 0', borderBottom: '1px solid var(--border-subtle)' }}>
                <span style={{ fontFamily: 'JetBrains Mono', fontSize: 9, color: 'var(--text-muted)', flexShrink: 0 }}>{r.id}</span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 12, color: r.color }}>{r.rule}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.4 }}>{r.detail}</div>
                </div>
              </div>
            ))}
          </div>
          {/* Worked annual fee proration */}
          <div className="card" style={{ borderTop: '3px solid #3563d4' }}>
            <div className="section-title">📋 Annual Fee Prorating Example</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 10 }}>
              {feeTransition.workedAnnualFee.oldProduct} (₤{feeTransition.workedAnnualFee.oldAnnualFee}/yr) → {feeTransition.workedAnnualFee.newProduct} (₤{feeTransition.workedAnnualFee.newAnnualFee}/yr)
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 12 }}>
              {[
                ['Days Used (Old)', feeTransition.workedAnnualFee.daysUsedOld, '#3563d4'],
                ['Refund Amount', `₤${feeTransition.workedAnnualFee.refundAmount}`, '#4ade80'],
                ['New Fee (Prorated)', `₤${feeTransition.workedAnnualFee.chargeNewAmount}`, '#d97706'],
                ['Net Customer Impact', `₤${feeTransition.workedAnnualFee.netImpact}`, '#dc2626'],
              ].map(([k,v,c]) => (
                <div key={k} style={{ background: 'var(--bg-base)', borderRadius: 'var(--radius-md)', padding: '8px 10px', textAlign: 'center' }}>
                  <div style={{ fontSize: 9, color: 'var(--text-muted)', textTransform: 'uppercase' }}>{k}</div>
                  <div style={{ fontSize: 18, fontWeight: 800, color: c, fontFamily: 'JetBrains Mono' }}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: '#4ade80', background: 'var(--bg-base)', padding: '10px', borderRadius: 'var(--radius-md)', lineHeight: 1.7 }}>
              <div><span style={{ color: '#8b949e' }}>// Old fee refund</span></div>
              <div>refund = ₤{feeTransition.workedAnnualFee.oldAnnualFee} × ({feeTransition.workedAnnualFee.daysRemainingOld}/365) = ₤{feeTransition.workedAnnualFee.refundAmount}</div>
              <div style={{ marginTop: 4 }}><span style={{ color: '#8b949e' }}>// New fee charge (prorated)</span></div>
              <div>charge = ₤{feeTransition.workedAnnualFee.newAnnualFee} × ({feeTransition.workedAnnualFee.daysRemainingOld}/365) = ₤{feeTransition.workedAnnualFee.chargeNewAmount}</div>
              <div style={{ marginTop: 4 }}><span style={{ color: '#8b949e' }}>// Net impact</span></div>
              <div>net = ₤{feeTransition.workedAnnualFee.chargeNewAmount} − ₤{feeTransition.workedAnnualFee.refundAmount} = <span style={{ color: '#f87171', fontWeight: 700 }}>₤{feeTransition.workedAnnualFee.netImpact}</span> additional</div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
