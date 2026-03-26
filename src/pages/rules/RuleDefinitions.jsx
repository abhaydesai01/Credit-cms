import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { conditionTypes, thresholdTypes, segmentation, ruleActions, priorityLogic, evaluationFlow, sampleRules } from '../../data/ruleEngineData'

export function RuleEngineNav({ active }) {
  const navigate = useNavigate()
  const items = [
    { key: 'definitions', label: '⚙️ Definitions',  href: '/rules/definitions' },
    { key: 'management',  label: '🛠️ Management', href: '/rules/management' },
  ]
  return (
    <div className="flex gap-1 mb-6" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', padding: 4, width: 'fit-content' }}>
      {items.map(i => (
        <button key={i.key} onClick={() => navigate(i.href)}
          style={{ padding: '7px 16px', borderRadius: 'var(--radius-md)', fontSize: 12, fontWeight: 700, cursor: 'pointer', border: 'none', transition: 'all 0.15s', background: active === i.key ? 'linear-gradient(135deg, #ea580c, #9a3412)' : 'transparent', color: active === i.key ? '#fff' : 'var(--text-secondary)' }}>
          {i.label}
        </button>
      ))}
    </div>
  )
}

export default function RuleDefinitions() {
  const [activeTab, setActiveTab] = useState('conditions')

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Rule Engine — Definitions</h1>
          <p className="page-subtitle">Conditions · Thresholds · Segmentation · Actions · Priority logic · Evaluation flow</p>
        </div>
      </div>
      <RuleEngineNav active="definitions" />

      <div style={{ display: 'flex', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', overflow: 'hidden', width: 'fit-content', marginBottom: 24 }}>
        {[['conditions','🧩 Conditions'],['thresholds','📊 Thresholds'],['actions','🎯 Actions'],['priority','⚖️ Priority'],['flow','🔄 Eval Flow'],['rules','📋 Sample Rules']].map(([v,l]) => (
          <button key={v} onClick={() => setActiveTab(v)} style={{ padding: '8px 14px', fontSize: 11, fontWeight: 700, cursor: 'pointer', border: 'none', transition: 'all 0.15s', background: activeTab === v ? 'linear-gradient(135deg, #ea580c, #9a3412)' : 'var(--bg-base)', color: activeTab === v ? '#fff' : 'var(--text-secondary)' }}>{l}</button>
        ))}
      </div>

      {/* ── CONDITIONS ── */}
      {activeTab === 'conditions' && (
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
            {/* Condition types */}
            <div className="table-container">
              <div className="table-toolbar"><span className="table-title">Condition Types (10)</span></div>
              <div className="table-scroll">
                <table>
                  <thead><tr><th>Type</th><th>Category</th><th>Operators</th><th>Examples</th></tr></thead>
                  <tbody>
                    {conditionTypes.map(c => (
                      <tr key={c.id}>
                        <td><span style={{ background: c.color + '20', color: c.color, padding: '2px 8px', borderRadius: 'var(--radius-full)', fontSize: 10, fontWeight: 700 }}>{c.icon} {c.id}</span></td>
                        <td style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{c.category}</td>
                        <td style={{ fontFamily: 'JetBrains Mono', fontSize: 9, color: 'var(--text-muted)' }}>{c.operators.join(', ')}</td>
                        <td style={{ fontSize: 10, color: 'var(--text-muted)', maxWidth: 160 }}>{c.examples.join(', ')}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            {/* Segmentation */}
            <div>
              <div className="section-title" style={{ marginBottom: 10 }}>Segmentation Dimensions (6)</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
                {segmentation.map(s => (
                  <div key={s.id} className="card" style={{ borderLeft: `3px solid ${s.color}`, padding: '8px 12px' }}>
                    <div className="flex items-center gap-2">
                      <span style={{ fontSize: 18 }}>{s.icon}</span>
                      <span style={{ fontWeight: 700, fontSize: 12, color: s.color }}>{s.name}</span>
                    </div>
                    <div style={{ fontSize: 10, color: 'var(--text-muted)', lineHeight: 1.4, marginTop: 2 }}>{s.description}</div>
                    <div style={{ fontSize: 9, fontFamily: 'JetBrains Mono', color: 'var(--text-muted)', marginTop: 3 }}>Pair: {s.pair}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── THRESHOLDS ── */}
      {activeTab === 'thresholds' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
          {thresholdTypes.map(t => (
            <div key={t.id} className="card" style={{ borderTop: `3px solid ${t.color}` }}>
              <div className="flex justify-between items-center" style={{ marginBottom: 4 }}>
                <span style={{ fontWeight: 700, fontSize: 14, color: t.color }}>{t.name}</span>
                <span style={{ fontFamily: 'JetBrains Mono', fontSize: 10, background: t.color + '20', color: t.color, padding: '2px 8px', borderRadius: 'var(--radius-full)' }}>{t.unit}</span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: 6 }}>{t.description}</div>
              <div style={{ fontSize: 11, fontFamily: 'JetBrains Mono', color: '#4ade80', background: 'var(--bg-base)', padding: '4px 8px', borderRadius: 'var(--radius-sm)' }}>Example: {t.example}</div>
            </div>
          ))}
        </div>
      )}

      {/* ── ACTIONS ── */}
      {activeTab === 'actions' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
          {ruleActions.map(a => (
            <div key={a.id} className="card" style={{ borderLeft: `4px solid ${a.color}` }}>
              <div className="flex justify-between items-start" style={{ marginBottom: 6 }}>
                <div className="flex items-center gap-2">
                  <span style={{ fontSize: 22 }}>{a.icon}</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14, color: a.color }}>{a.name}</div>
                    <span style={{ fontSize: 9, fontWeight: 700, background: a.severity === 'CRITICAL' ? '#450a0a' : a.severity === 'HIGH' ? '#dc262622' : a.severity === 'MEDIUM' ? '#d9770622' : '#16a34a22', color: a.severity === 'CRITICAL' ? '#fca5a5' : a.severity === 'HIGH' ? '#f87171' : a.severity === 'MEDIUM' ? '#d97706' : '#4ade80', padding: '1px 6px', borderRadius: 'var(--radius-full)' }}>{a.severity}</span>
                  </div>
                </div>
                <span style={{ fontFamily: 'JetBrains Mono', fontSize: 9, color: 'var(--text-muted)' }}>{a.id}</span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: 6 }}>{a.description}</div>
              <div style={{ fontSize: 10, fontFamily: 'JetBrains Mono', background: 'var(--bg-base)', padding: '4px 8px', borderRadius: 'var(--radius-sm)', color: '#a78bfa' }}>Response: {a.responseCode}</div>
            </div>
          ))}
        </div>
      )}

      {/* ── PRIORITY ── */}
      {activeTab === 'priority' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 20 }}>
          <div>
            <div className="card" style={{ marginBottom: 16 }}>
              <div className="section-title">⚖️ Priority Levels (6)</div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 14 }}>{priorityLogic.description}</div>
              {priorityLogic.priorityLevels.map(p => (
                <div key={p.level} style={{ display: 'flex', gap: 12, padding: '8px 0', borderBottom: '1px solid var(--border-subtle)', alignItems: 'center' }}>
                  <div style={{ width: 30, height: 30, borderRadius: '50%', background: p.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 800, color: '#fff', flexShrink: 0 }}>{p.level}</div>
                  <div style={{ flex: 1 }}>
                    <div className="flex items-center gap-2">
                      <span style={{ fontWeight: 700, fontSize: 12, color: p.color }}>{p.name}</span>
                      <span style={{ fontSize: 8, fontWeight: 700, padding: '1px 5px', borderRadius: 'var(--radius-full)', background: p.overridable ? '#d9770622' : '#dc262622', color: p.overridable ? '#d97706' : '#f87171' }}>{p.overridable ? 'OVERRIDABLE' : 'MANDATORY'}</span>
                    </div>
                    <div style={{ fontSize: 10, color: 'var(--text-muted)', lineHeight: 1.4 }}>{p.examples}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="card">
              <div className="section-title">🔧 Conflict Resolution Strategies</div>
              {priorityLogic.conflictResolution.map((c, i) => (
                <div key={i} style={{ padding: '8px 0', borderBottom: i < priorityLogic.conflictResolution.length - 1 ? '1px solid var(--border-subtle)' : 'none' }}>
                  <div className="flex items-center gap-2" style={{ marginBottom: 3 }}>
                    <span style={{ fontWeight: 700, fontSize: 12 }}>{c.strategy}</span>
                    {c.default && <span style={{ fontSize: 8, fontWeight: 700, padding: '1px 5px', borderRadius: 'var(--radius-full)', background: '#16a34a22', color: '#4ade80' }}>DEFAULT</span>}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.5 }}>{c.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── EVALUATION FLOW ── */}
      {activeTab === 'flow' && (
        <div style={{ maxWidth: 900 }}>
          <div style={{ marginBottom: 12, padding: '6px 12px', background: '#ea580c15', border: '1px solid #ea580c33', borderRadius: 'var(--radius-md)', fontSize: 11, color: '#fb923c' }}>
            🏎️ <strong>Target SLA:</strong> Full rule evaluation &lt; 15ms (P95). 9-step pipeline with short-circuit optimisation.
          </div>
          {evaluationFlow.map((s, i) => (
            <div key={s.step} style={{ display: 'flex', gap: 14, marginBottom: 8, position: 'relative' }}>
              {i < evaluationFlow.length - 1 && <div style={{ position: 'absolute', left: 17, top: 40, width: 2, height: 'calc(100% - 6px)', background: 'var(--border-subtle)' }} />}
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: s.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0, zIndex: 1, boxShadow: `0 0 0 3px ${s.color}33` }}>{s.icon}</div>
              <div className="card" style={{ flex: 1, padding: '8px 14px', borderLeft: `3px solid ${s.color}` }}>
                <div className="flex justify-between items-center" style={{ marginBottom: 2 }}>
                  <div className="flex items-center gap-2">
                    <span style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: 'var(--text-muted)' }}>Step {s.step}</span>
                    <span style={{ fontWeight: 700, fontSize: 13, color: s.color }}>{s.label}</span>
                  </div>
                  <span style={{ fontFamily: 'JetBrains Mono', fontSize: 10, fontWeight: 700, color: '#4ade80', background: '#16a34a15', padding: '1px 6px', borderRadius: 'var(--radius-full)' }}>{s.timing}</span>
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.4 }}>{s.detail}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── SAMPLE RULES ── */}
      {activeTab === 'rules' && (
        <div className="table-container">
          <div className="table-toolbar"><span className="table-title">Active Rule Catalogue (8 Rules)</span></div>
          <div className="table-scroll">
            <table>
              <thead><tr><th>ID</th><th>Rule Name</th><th>Priority</th><th>Conditions</th><th>Action</th><th>Segment</th><th>Version</th><th>Status</th></tr></thead>
              <tbody>
                {sampleRules.map(r => {
                  const actionObj = ruleActions.find(a => a.id === r.action) || {}
                  return (
                    <tr key={r.id}>
                      <td style={{ fontFamily: 'JetBrains Mono', fontSize: 10 }}>{r.id}</td>
                      <td style={{ fontWeight: 600, fontSize: 12, color: r.color }}>{r.name}</td>
                      <td style={{ textAlign: 'center' }}><span style={{ width: 22, height: 22, borderRadius: '50%', background: priorityLogic.priorityLevels[r.priority - 1]?.color || '#64748b', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 800, color: '#fff' }}>{r.priority}</span></td>
                      <td style={{ fontFamily: 'JetBrains Mono', fontSize: 9, color: 'var(--text-muted)', maxWidth: 220 }}>{r.conditions}</td>
                      <td><span style={{ background: (actionObj.color || '#64748b') + '20', color: actionObj.color || '#64748b', padding: '2px 6px', borderRadius: 'var(--radius-full)', fontSize: 9, fontWeight: 700 }}>{actionObj.icon} {r.action}</span></td>
                      <td style={{ fontSize: 10 }}>{r.segment}</td>
                      <td style={{ fontFamily: 'JetBrains Mono', fontSize: 10 }}>v{r.version}</td>
                      <td><span style={{ background: r.status === 'ACTIVE' ? '#16a34a22' : '#d9770622', color: r.status === 'ACTIVE' ? '#4ade80' : '#d97706', padding: '2px 6px', borderRadius: 'var(--radius-full)', fontSize: 9, fontWeight: 700 }}>{r.status}</span></td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
