import { useState } from 'react'
import { versioningSpec, guiBuilder, simulationSpec, performanceSpec, ruleActions } from '../../data/ruleEngineData'
import { RuleEngineNav } from './RuleDefinitions'

export default function RuleManagement() {
  const [activeTab, setActiveTab] = useState('versioning')

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Rule Management & Testing</h1>
          <p className="page-subtitle">Versioning · Visual builder · Simulation · Performance monitoring</p>
        </div>
      </div>
      <RuleEngineNav active="management" />

      <div style={{ display: 'flex', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', overflow: 'hidden', width: 'fit-content', marginBottom: 24 }}>
        {[['versioning','📅 Versioning'],['builder','🧩 Rule Builder'],['simulation','🔬 Simulation'],['performance','🏎️ Performance']].map(([v,l]) => (
          <button key={v} onClick={() => setActiveTab(v)} style={{ padding: '8px 16px', fontSize: 12, fontWeight: 700, cursor: 'pointer', border: 'none', transition: 'all 0.15s', background: activeTab === v ? 'linear-gradient(135deg, #ea580c, #9a3412)' : 'var(--bg-base)', color: activeTab === v ? '#fff' : 'var(--text-secondary)' }}>{l}</button>
        ))}
      </div>

      {/* ── VERSIONING ── */}
      {activeTab === 'versioning' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <div>
            <div className="card" style={{ marginBottom: 16 }}>
              <div className="section-title">📅 Version Schema</div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 12 }}>{versioningSpec.description}</div>
              <div className="table-scroll">
                <table>
                  <thead><tr><th>Field</th><th>Type</th><th>Description</th></tr></thead>
                  <tbody>
                    {versioningSpec.fields.map(f => (
                      <tr key={f.field}>
                        <td style={{ fontFamily: 'JetBrains Mono', fontSize: 10, fontWeight: 700, color: '#fb923c' }}>{f.field}</td>
                        <td style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: 'var(--text-muted)' }}>{f.type}</td>
                        <td style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{f.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className="card">
            <div className="section-title">🔄 Version Lifecycle</div>
            {versioningSpec.lifecycle.map((s, i) => (
              <div key={s.status} style={{ display: 'flex', gap: 10, padding: '10px 0', borderBottom: i < versioningSpec.lifecycle.length - 1 ? '1px solid var(--border-subtle)' : 'none', alignItems: 'center' }}>
                <span style={{ fontSize: 20 }}>{s.icon}</span>
                <div style={{ flex: 1 }}>
                  <span style={{ fontWeight: 700, fontSize: 12, color: s.color }}>{s.status}</span>
                  {s.nextStates.length > 0 && (
                    <div className="flex gap-1 flex-wrap" style={{ marginTop: 4 }}>
                      <span style={{ fontSize: 9, color: 'var(--text-muted)' }}>→</span>
                      {s.nextStates.map(ns => {
                        const target = versioningSpec.lifecycle.find(l => l.status === ns)
                        return <span key={ns} style={{ fontSize: 9, fontWeight: 700, background: (target?.color || '#64748b') + '20', color: target?.color || '#64748b', padding: '1px 5px', borderRadius: 'var(--radius-full)' }}>{ns}</span>
                      })}
                    </div>
                  )}
                  {s.nextStates.length === 0 && <div style={{ fontSize: 9, color: 'var(--text-muted)', marginTop: 3 }}>Terminal state</div>}
                </div>
              </div>
            ))}
            {/* Flow diagram */}
            <div style={{ marginTop: 12, padding: '10px', background: 'var(--bg-base)', borderRadius: 'var(--radius-md)' }}>
              <div style={{ fontSize: 9, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 6 }}>Lifecycle Flow</div>
              <div className="flex items-center justify-center gap-1 flex-wrap">
                {versioningSpec.lifecycle.map((s, i) => (
                  <span key={s.status} className="flex items-center gap-1">
                    <span style={{ background: s.color + '20', color: s.color, padding: '2px 8px', borderRadius: 'var(--radius-md)', fontSize: 10, fontWeight: 700 }}>{s.icon} {s.status}</span>
                    {i < versioningSpec.lifecycle.length - 1 && <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>→</span>}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── RULE BUILDER ── */}
      {activeTab === 'builder' && (
        <div>
          <div className="card" style={{ marginBottom: 16 }}>
            <div className="section-title">🧩 Visual Rule Builder — Drag & Drop</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 14 }}>{guiBuilder.description}</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
              {guiBuilder.components.map(c => (
                <div key={c.id} style={{ background: 'var(--bg-base)', borderRadius: 'var(--radius-md)', padding: '10px', borderLeft: `3px solid ${c.color}` }}>
                  <div className="flex items-center gap-2" style={{ marginBottom: 3 }}>
                    <span style={{ fontSize: 16 }}>{c.icon}</span>
                    <span style={{ fontWeight: 700, fontSize: 11, color: c.color }}>{c.name}</span>
                  </div>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)', lineHeight: 1.4 }}>{c.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual rule example */}
          <div className="card" style={{ borderTop: '3px solid #ea580c' }}>
            <div className="section-title">📋 Visual Builder Example — "{guiBuilder.sampleVisual.ruleName}"</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 12 }}>
              {/* Visual blocks */}
              <div>
                <div style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700, marginBottom: 8 }}>Builder Canvas</div>
                {guiBuilder.sampleVisual.blocks.map((block, i) => {
                  if (block.type === 'SEGMENT') {
                    return <div key={i} style={{ background: '#7c3aed20', border: '1px dashed #7c3aed', borderRadius: 'var(--radius-md)', padding: '8px 12px', marginBottom: 8 }}>
                      <span style={{ fontSize: 10, fontWeight: 700, color: '#a78bfa' }}>🏷️ SEGMENT</span>
                      <span style={{ fontFamily: 'JetBrains Mono', fontSize: 12, fontWeight: 700, color: '#7c3aed', marginLeft: 8 }}>{block.value}</span>
                    </div>
                  }
                  if (block.type === 'AND' || block.type === 'OR') {
                    return <div key={i} style={{ background: block.type === 'AND' ? '#16a34a10' : '#d9770610', border: `1px solid ${block.type === 'AND' ? '#16a34a33' : '#d9770633'}`, borderRadius: 'var(--radius-md)', padding: '8px 10px', marginBottom: 8 }}>
                      <span style={{ fontFamily: 'JetBrains Mono', fontSize: 10, fontWeight: 800, color: block.type === 'AND' ? '#4ade80' : '#d97706', marginBottom: 4, display: 'block' }}>🔗 {block.type}</span>
                      {block.children.map((child, j) => (
                        <div key={j} style={{ background: (child.type === 'CONDITION' ? '#3563d4' : '#d97706') + '15', borderLeft: `2px solid ${child.type === 'CONDITION' ? '#3563d4' : '#d97706'}`, borderRadius: 'var(--radius-sm)', padding: '4px 8px', marginBottom: 4, marginLeft: 12 }}>
                          <span style={{ fontSize: 9, fontWeight: 700, color: child.type === 'CONDITION' ? '#60a5fa' : '#fbbf24' }}>{child.type === 'CONDITION' ? '🧩' : '📊'} {child.field || child.counter}</span>
                          <span style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: 'var(--text-primary)', marginLeft: 6 }}>{child.operator} {child.value}</span>
                        </div>
                      ))}
                    </div>
                  }
                  if (block.type === 'ACTION') {
                    const pri = ruleActions.find(a => a.id === block.primary)
                    const sec = ruleActions.find(a => a.id === block.secondary)
                    return <div key={i} style={{ background: '#dc262615', border: '1px solid #dc262633', borderRadius: 'var(--radius-md)', padding: '8px 12px' }}>
                      <span style={{ fontSize: 10, fontWeight: 700, color: '#f87171' }}>🎯 ACTION</span>
                      <div className="flex gap-2" style={{ marginTop: 4 }}>
                        <span style={{ background: (pri?.color || '#dc2626') + '30', color: pri?.color || '#f87171', padding: '3px 8px', borderRadius: 'var(--radius-md)', fontSize: 11, fontWeight: 700 }}>{pri?.icon} {block.primary}</span>
                        <span style={{ color: 'var(--text-muted)' }}>+</span>
                        <span style={{ background: (sec?.color || '#0891b2') + '30', color: sec?.color || '#22d3ee', padding: '3px 8px', borderRadius: 'var(--radius-md)', fontSize: 11, fontWeight: 700 }}>{sec?.icon} {block.secondary}</span>
                      </div>
                    </div>
                  }
                  return null
                })}
              </div>
              {/* Pseudocode preview */}
              <div>
                <div style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700, marginBottom: 8 }}>👁️ Live Preview (Natural Language)</div>
                <div style={{ background: '#0d1117', border: '1px solid #30363d', borderRadius: 'var(--radius-lg)', padding: '14px 18px', overflow: 'auto' }}>
                  <pre style={{ fontFamily: 'JetBrains Mono', fontSize: 11, lineHeight: 1.8, color: '#e6edf3', margin: 0, whiteSpace: 'pre-wrap' }}>
                    {guiBuilder.sampleVisual.pseudocode.split('\n').map((line, idx) => {
                      let color = '#e6edf3'
                      if (line.trim().startsWith('IF') || line.trim().startsWith('AND') || line.trim().startsWith('THEN')) color = '#ff7b72'
                      else if (line.trim().startsWith('OR')) color = '#d2a8ff'
                      return <span key={idx} style={{ color }}>{line}{'\n'}</span>
                    })}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── SIMULATION ── */}
      {activeTab === 'simulation' && (
        <div>
          <div className="card" style={{ marginBottom: 16 }}>
            <div className="section-title">🔬 Testing & Simulation Modes</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 14 }}>{simulationSpec.description}</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
              {simulationSpec.modes.map(m => (
                <div key={m.id} className="card" style={{ borderTop: `3px solid ${m.color}`, textAlign: 'center' }}>
                  <div style={{ fontSize: 28, marginBottom: 4 }}>{m.icon}</div>
                  <div style={{ fontWeight: 700, fontSize: 13, color: m.color }}>{m.name}</div>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)', lineHeight: 1.4, marginTop: 4 }}>{m.desc}</div>
                </div>
              ))}
            </div>
          </div>
          {/* Sample simulation results */}
          <div className="table-container">
            <div className="table-toolbar"><span className="table-title">Simulation Results — Single Transaction Mode</span></div>
            <div className="table-scroll">
              <table>
                <thead><tr><th>Txn ID</th><th>Amount</th><th>MCC</th><th>Country</th><th>Channel</th><th>Rules Evaluated</th><th>Rules Fired</th><th>Final Action</th><th>Time</th></tr></thead>
                <tbody>
                  {simulationSpec.sampleResults.map(r => {
                    const actionObj = ruleActions.find(a => a.id === r.finalAction)
                    const actionColor = actionObj?.color || (r.finalAction === 'APPROVED' ? '#16a34a' : '#64748b')
                    return (
                      <tr key={r.txnId}>
                        <td style={{ fontFamily: 'JetBrains Mono', fontSize: 10 }}>{r.txnId}</td>
                        <td style={{ fontFamily: 'JetBrains Mono', fontWeight: 600 }}>₤{r.amount.toLocaleString()}</td>
                        <td style={{ fontFamily: 'JetBrains Mono', fontSize: 11 }}>{r.mcc}</td>
                        <td style={{ fontWeight: 600, fontSize: 11 }}>{r.country}</td>
                        <td style={{ fontSize: 11 }}>{r.channel}</td>
                        <td style={{ textAlign: 'center', fontFamily: 'JetBrains Mono' }}>{r.rulesEvaluated}</td>
                        <td style={{ textAlign: 'center', fontFamily: 'JetBrains Mono', fontWeight: 700, color: r.rulesFired > 0 ? '#f87171' : '#4ade80' }}>{r.rulesFired}</td>
                        <td><span style={{ background: actionColor + '20', color: actionColor, padding: '2px 8px', borderRadius: 'var(--radius-full)', fontSize: 10, fontWeight: 700 }}>{actionObj?.icon || '✅'} {r.finalAction}</span></td>
                        <td style={{ fontFamily: 'JetBrains Mono', fontSize: 10, fontWeight: 700, color: '#4ade80' }}>{r.time}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ── PERFORMANCE ── */}
      {activeTab === 'performance' && (
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 20 }}>
            {performanceSpec.slaTargets.map(s => (
              <div key={s.metric} className="card" style={{ borderLeft: `4px solid ${s.color}`, textAlign: 'center' }}>
                <div style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase' }}>{s.metric}</div>
                <div style={{ fontSize: 22, fontWeight: 800, color: '#4ade80', fontFamily: 'JetBrains Mono', margin: '4px 0' }}>{s.actual}</div>
                <div className="flex justify-center items-center gap-2">
                  <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>Target: {s.target}</span>
                  <span style={{ fontSize: 10, fontWeight: 700, color: '#4ade80' }}>✅ {s.status}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="card">
            <div className="section-title">🏗️ Performance Architecture</div>
            {performanceSpec.architecture.map((a, i) => (
              <div key={a.layer} style={{ display: 'flex', gap: 12, padding: '10px 0', borderBottom: i < performanceSpec.architecture.length - 1 ? '1px solid var(--border-subtle)' : 'none' }}>
                <span style={{ fontSize: 20 }}>{a.icon}</span>
                <div style={{ flex: 1 }}>
                  <div className="flex items-center gap-2" style={{ marginBottom: 2 }}>
                    <span style={{ fontWeight: 700, fontSize: 13 }}>{a.layer}</span>
                    <span style={{ fontFamily: 'JetBrains Mono', fontSize: 9, background: '#ea580c22', color: '#fb923c', padding: '1px 6px', borderRadius: 'var(--radius-full)' }}>{a.tech}</span>
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.4 }}>{a.detail}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
