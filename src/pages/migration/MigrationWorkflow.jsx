import { useState } from 'react'
import { numberRetention, auditTrail, rollbackProcedures, apiSpecs, guiScreens } from '../../data/upgradeData'
import { MigrationModuleNav } from './ProductMigration'

export default function MigrationWorkflow() {
  const [activeTab, setActiveTab] = useState('retention')

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Migration Workflow & Audit</h1>
          <p className="page-subtitle">Number retention · Audit trail · Rollback procedures · API & GUI specifications</p>
        </div>
      </div>
      <MigrationModuleNav active="workflow" />

      <div style={{ display: 'flex', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', overflow: 'hidden', width: 'fit-content', marginBottom: 24 }}>
        {[['retention','🔢 Number Retention'],['audit','📋 Audit Trail'],['rollback','⏪ Rollback'],['api','🔌 API & GUI']].map(([v,l]) => (
          <button key={v} onClick={() => setActiveTab(v)} style={{ padding: '8px 14px', fontSize: 11, fontWeight: 700, cursor: 'pointer', border: 'none', transition: 'all 0.15s', background: activeTab === v ? 'linear-gradient(135deg, #7c3aed, #5b21b6)' : 'var(--bg-base)', color: activeTab === v ? '#fff' : 'var(--text-secondary)' }}>{l}</button>
        ))}
      </div>

      {/* ── NUMBER RETENTION ── */}
      {activeTab === 'retention' && (
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14, marginBottom: 20 }}>
            {numberRetention.rules.map(r => (
              <div key={r.scenario} className="card" style={{ borderLeft: `4px solid ${r.color}` }}>
                <div className="flex items-center gap-2" style={{ marginBottom: 6 }}>
                  <span style={{ fontSize: 20 }}>{r.icon}</span>
                  <span style={{ fontWeight: 700, fontSize: 13, color: r.color }}>{r.scenario}</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6, marginBottom: 8 }}>
                  {[
                    ['Card # Retained', r.cardNumberRetained],
                    ['Account # Retained', r.accountNumberRetained],
                    ['New Card Issued', r.newCardIssued],
                  ].map(([k,v]) => (
                    <div key={k} style={{ background: 'var(--bg-base)', borderRadius: 'var(--radius-sm)', padding: '5px 8px', textAlign: 'center' }}>
                      <div style={{ fontSize: 9, color: 'var(--text-muted)', textTransform: 'uppercase' }}>{k}</div>
                      <div style={{ fontSize: 14, fontWeight: 700 }}>{v ? '✅' : '❌'}</div>
                    </div>
                  ))}
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.5 }}>{r.note}</div>
                {r.binChange && <div style={{ marginTop: 6, background: '#d9770615', color: '#d97706', padding: '3px 8px', borderRadius: 'var(--radius-sm)', fontSize: 10, fontWeight: 700 }}>⚠ BIN range changes — new PAN required</div>}
              </div>
            ))}
          </div>
          {/* Overlap policy */}
          <div className="card" style={{ borderTop: '3px solid #7c3aed' }}>
            <div className="section-title">🔄 Card Overlap Policy</div>
            <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: 12 }}>
              <div style={{ background: 'var(--bg-base)', borderRadius: 'var(--radius-md)', padding: '12px', textAlign: 'center' }}>
                <div style={{ fontSize: 9, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Overlap Window</div>
                <div style={{ fontSize: 24, fontWeight: 800, color: '#7c3aed', fontFamily: 'JetBrains Mono' }}>{numberRetention.overlapPolicy.duration}</div>
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6, alignSelf: 'center' }}>{numberRetention.overlapPolicy.description}</div>
            </div>
          </div>
        </div>
      )}

      {/* ── AUDIT TRAIL ── */}
      {activeTab === 'audit' && (
        <div>
          <div style={{ marginBottom: 16, padding: '8px 14px', background: '#7c3aed15', border: '1px solid #7c3aed33', borderRadius: 'var(--radius-md)', display: 'flex', gap: 8, alignItems: 'center' }}>
            <span style={{ fontSize: 16 }}>🗄️</span>
            <span style={{ fontSize: 12, color: '#a78bfa', fontWeight: 700 }}>Retention: {auditTrail.retentionPeriod}</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
            <div className="table-container">
              <div className="table-toolbar"><span className="table-title">Audit Record Schema (18 fields)</span></div>
              <div className="table-scroll">
                <table>
                  <thead><tr><th>Field</th><th>Type</th><th>Description</th></tr></thead>
                  <tbody>
                    {auditTrail.fields.map(f => (
                      <tr key={f.field}>
                        <td style={{ fontFamily: 'JetBrains Mono', fontSize: 10, fontWeight: 700, color: '#a78bfa' }}>{f.field}</td>
                        <td style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: 'var(--text-muted)' }}>{f.type}</td>
                        <td style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{f.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="table-container">
              <div className="table-toolbar"><span className="table-title">Sample Audit Entries</span></div>
              <div className="table-scroll">
                <table>
                  <thead><tr><th>ID</th><th>Account</th><th>From → To</th><th>Type</th><th>Status</th><th>Balance</th></tr></thead>
                  <tbody>
                    {auditTrail.sampleEntries.map(e => {
                      const statusColors = { EXECUTED: '#4ade80', ROLLED_BACK: '#f87171', PENDING: '#d97706' }
                      return (
                        <tr key={e.id}>
                          <td style={{ fontFamily: 'JetBrains Mono', fontSize: 10 }}>{e.id}</td>
                          <td style={{ fontFamily: 'JetBrains Mono', fontSize: 10 }}>{e.account}</td>
                          <td style={{ fontSize: 11 }}>{e.from} → {e.to}</td>
                          <td><span style={{ background: e.type === 'UPGRADE' ? '#16a34a20' : '#d9770620', color: e.type === 'UPGRADE' ? '#4ade80' : '#d97706', padding: '2px 6px', borderRadius: 'var(--radius-full)', fontSize: 9, fontWeight: 700 }}>{e.type}</span></td>
                          <td><span style={{ color: statusColors[e.status] || '#d97706', fontWeight: 700, fontSize: 11 }}>{e.status}</span></td>
                          <td style={{ fontFamily: 'JetBrains Mono', fontSize: 11 }}>₤{e.balanceTransferred.toLocaleString()}</td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── ROLLBACK ── */}
      {activeTab === 'rollback' && (
        <div>
          <div style={{ marginBottom: 16, padding: '8px 14px', background: '#dc262615', border: '1px solid #dc262633', borderRadius: 'var(--radius-md)', display: 'flex', gap: 8, alignItems: 'center' }}>
            <span style={{ fontSize: 16 }}>⏱️</span>
            <span style={{ fontSize: 12, color: '#f87171', fontWeight: 700 }}>Rollback Window: {rollbackProcedures.rollbackWindow}</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12, marginBottom: 20 }}>
            {rollbackProcedures.conditions.map(c => (
              <div key={c.id} className="card" style={{ borderLeft: `4px solid ${c.color}` }}>
                <div className="flex items-center gap-2" style={{ marginBottom: 4 }}>
                  <span style={{ fontSize: 18 }}>{c.icon}</span>
                  <span style={{ fontWeight: 700, fontSize: 13, color: c.color }}>{c.condition}</span>
                  <span style={{ fontFamily: 'JetBrains Mono', fontSize: 9, color: 'var(--text-muted)' }}>{c.id}</span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{c.detail}</div>
              </div>
            ))}
          </div>

          <div className="section-title" style={{ marginBottom: 14 }}>7-Step Rollback Procedure</div>
          <div style={{ maxWidth: 850 }}>
            {rollbackProcedures.steps.map((s, i) => (
              <div key={s.step} style={{ display: 'flex', gap: 14, marginBottom: 10, position: 'relative' }}>
                {i < rollbackProcedures.steps.length - 1 && <div style={{ position: 'absolute', left: 16, top: 40, width: 2, height: 'calc(100% - 8px)', background: 'var(--border-subtle)' }} />}
                <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'linear-gradient(135deg, #dc2626, #991b1b)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 800, color: '#fff', flexShrink: 0, zIndex: 1 }}>{s.step}</div>
                <div className="card" style={{ flex: 1, padding: '10px 14px', borderLeft: '3px solid #dc2626' }}>
                  <div style={{ fontWeight: 700, fontSize: 13, color: '#f87171', marginBottom: 2 }}>{s.label}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{s.detail}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── API & GUI ── */}
      {activeTab === 'api' && (
        <div>
          <div className="table-container" style={{ marginBottom: 20 }}>
            <div className="table-toolbar"><span className="table-title">REST API Endpoints — Product Migration</span></div>
            <div className="table-scroll">
              <table>
                <thead><tr><th>Method</th><th>Endpoint</th><th>Description</th><th>Auth</th><th>Response</th></tr></thead>
                <tbody>
                  {apiSpecs.map(a => {
                    const methodColors = { GET: '#16a34a', POST: '#3563d4', PUT: '#d97706', DELETE: '#dc2626' }
                    return (
                      <tr key={a.endpoint + a.method}>
                        <td><span style={{ background: (methodColors[a.method] || '#64748b') + '20', color: methodColors[a.method] || '#64748b', padding: '2px 8px', borderRadius: 'var(--radius-full)', fontSize: 10, fontWeight: 700, fontFamily: 'JetBrains Mono' }}>{a.method}</span></td>
                        <td style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: '#a78bfa', fontWeight: 600 }}>{a.endpoint}</td>
                        <td style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{a.description}</td>
                        <td><span style={{ fontSize: 10, fontWeight: 700 }}>{a.auth}</span></td>
                        <td style={{ fontFamily: 'JetBrains Mono', fontSize: 9, color: 'var(--text-muted)', maxWidth: 200 }}>{a.response}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="section-title" style={{ marginBottom: 12 }}>GUI Screen Specifications</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14 }}>
            {guiScreens.map(g => (
              <div key={g.screen} className="card" style={{ borderLeft: `4px solid ${g.color}` }}>
                <div className="flex items-center gap-2" style={{ marginBottom: 6 }}>
                  <span style={{ fontSize: 20 }}>{g.icon}</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 13, color: g.color }}>{g.screen}</div>
                    <span style={{ fontSize: 10, fontWeight: 700, background: g.color + '20', color: g.color, padding: '1px 6px', borderRadius: 'var(--radius-full)' }}>Role: {g.role}</span>
                  </div>
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{g.description}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
