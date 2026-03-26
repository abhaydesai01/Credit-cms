import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { delinquencyLevels, productGroupConfig, incrementLogic, resetRules, statusImpactMap, penaltySchedule } from '../../data/delinquencyData'

export function DelinqModuleNav({ active }) {
  const navigate = useNavigate()
  const items = [
    { key: 'config',   label: '⚙️ Config & Rules',       href: '/delinquency/config'   },
    { key: 'workflow', label: '📋 Workflow & Reporting', href: '/delinquency/workflow' },
  ]
  return (
    <div className="flex gap-1 mb-6" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', padding: 4, width: 'fit-content' }}>
      {items.map(item => (
        <button key={item.key} onClick={() => navigate(item.href)}
          style={{ padding: '7px 16px', borderRadius: 'var(--radius-md)', fontSize: 12, fontWeight: 700, cursor: 'pointer', border: 'none', transition: 'all 0.15s', background: active === item.key ? 'linear-gradient(135deg, #dc2626, #991b1b)' : 'transparent', color: active === item.key ? '#fff' : 'var(--text-secondary)' }}>
          {item.label}
        </button>
      ))}
    </div>
  )
}

export default function DelinquencyConfig() {
  const [activeTab, setActiveTab] = useState('levels')
  const [selectedGroup, setSelectedGroup] = useState(productGroupConfig[0])

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Delinquency Management</h1>
          <p className="page-subtitle">Level definitions · Increment/reset logic · Status impact · Penalty schedule · Product group config</p>
        </div>
      </div>
      <DelinqModuleNav active="config" />

      <div style={{ display: 'flex', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', overflow: 'hidden', width: 'fit-content', marginBottom: 24 }}>
        {[['levels','📊 Level Definitions'],['increment','📈 Increment Logic'],['reset','🔄 Reset Rules'],['status','🎯 Status Impact'],['penalties','💰 Penalty Schedule']].map(([v,l]) => (
          <button key={v} onClick={() => setActiveTab(v)} style={{ padding: '8px 14px', fontSize: 11, fontWeight: 700, cursor: 'pointer', border: 'none', transition: 'all 0.15s', background: activeTab === v ? 'linear-gradient(135deg, #dc2626, #991b1b)' : 'var(--bg-base)', color: activeTab === v ? '#fff' : 'var(--text-secondary)' }}>{l}</button>
        ))}
      </div>

      {/* ── LEVEL DEFINITIONS ── */}
      {activeTab === 'levels' && (
        <div>
          {/* Level cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12, marginBottom: 24 }}>
            {delinquencyLevels.map(lv => (
              <div key={lv.level} className="card" style={{ borderTop: `4px solid ${lv.color}`, textAlign: 'center' }}>
                <div style={{ fontSize: 28, marginBottom: 6 }}>{lv.icon}</div>
                <div style={{ fontSize: 20, fontWeight: 800, color: lv.color, fontFamily: 'JetBrains Mono' }}>L{lv.level}</div>
                <div style={{ fontWeight: 700, fontSize: 12, marginBottom: 4 }}>{lv.name}</div>
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: lv.color, marginBottom: 6 }}>{lv.dpdRange} DPD</div>
                <div style={{ fontSize: 10, color: 'var(--text-muted)', lineHeight: 1.4, marginBottom: 8 }}>{lv.description}</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 9, color: 'var(--text-muted)', borderTop: '1px solid var(--border-subtle)', paddingTop: 6 }}>
                  <span>{lv.ifrs9Stage}</span>
                  <span style={{ fontWeight: 700, color: lv.provisionRate > 0 ? '#f87171' : '#4ade80' }}>{lv.provisionRate}% prov.</span>
                </div>
              </div>
            ))}
          </div>

          {/* Product group config */}
          <div className="section-title" style={{ marginBottom: 12 }}>Product Group Configuration</div>
          <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
            {productGroupConfig.map(g => (
              <button key={g.group} onClick={() => setSelectedGroup(g)}
                style={{ padding: '6px 14px', borderRadius: 'var(--radius-md)', fontSize: 11, fontWeight: 700, cursor: 'pointer', border: `1px solid ${selectedGroup.group === g.group ? g.color : 'var(--border-default)'}`, background: selectedGroup.group === g.group ? g.color + '15' : 'var(--bg-base)', color: selectedGroup.group === g.group ? g.color : 'var(--text-secondary)' }}>
                {g.group}
              </button>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div className="card" style={{ borderLeft: `4px solid ${selectedGroup.color}` }}>
              <div className="section-title">{selectedGroup.group} — DPD Ranges & Penalties</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 10 }}>Products: {selectedGroup.products.join(', ')}</div>
              <div className="table-scroll">
                <table><thead><tr><th>Level</th><th>DPD Range</th><th>Penalty</th><th>Late Fee</th></tr></thead>
                  <tbody>
                    {selectedGroup.levels.map(l => (
                      <tr key={l.level}>
                        <td style={{ fontWeight: 700, color: delinquencyLevels[l.level]?.color }}>{delinquencyLevels[l.level]?.icon} L{l.level}</td>
                        <td style={{ fontFamily: 'JetBrains Mono' }}>{l.dpdStart}–{l.dpdEnd === 999 ? '∞' : l.dpdEnd}</td>
                        <td style={{ fontFamily: 'JetBrains Mono', fontWeight: 700, color: l.penaltyAmount ? '#f87171' : 'var(--text-muted)' }}>₤{l.penaltyAmount}</td>
                        <td style={{ fontFamily: 'JetBrains Mono' }}>₤{l.lateFee}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="card">
              <div className="section-title">Configuration Parameters</div>
              {[
                ['Reset Threshold', `Up to Level ${selectedGroup.resetThreshold}`],
                ['Irreversible Level', `Level ${selectedGroup.irreversibleLevel} (Charge-Off)`],
                ['Reset Condition', selectedGroup.resetCondition],
              ].map(([k,v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border-subtle)', fontSize: 12 }}>
                  <span style={{ color: 'var(--text-secondary)' }}>{k}</span>
                  <span style={{ fontWeight: 700 }}>{v}</span>
                </div>
              ))}
              {/* Visual escalation path */}
              <div style={{ marginTop: 14 }}>
                <div style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 700, marginBottom: 8 }}>ESCALATION PATH</div>
                <div className="flex items-center gap-2 flex-wrap">
                  {delinquencyLevels.map((lv, i) => (
                    <span key={lv.level} className="flex items-center gap-2">
                      <span style={{ background: lv.color + '20', color: lv.color, padding: '3px 10px', borderRadius: 'var(--radius-md)', fontSize: 11, fontWeight: 700 }}>{lv.icon} L{lv.level}</span>
                      {i < delinquencyLevels.length - 1 && <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>→</span>}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── INCREMENT LOGIC ── */}
      {activeTab === 'increment' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20 }}>
          <div>
            <div className="card" style={{ marginBottom: 16 }}>
              <div className="section-title">📈 Increment Rules</div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 14 }}>{incrementLogic.description}</div>
              {incrementLogic.rules.map((r, i) => (
                <div key={i} style={{ display: 'flex', gap: 12, padding: '8px 0', borderBottom: '1px solid var(--border-subtle)' }}>
                  <span style={{ fontSize: 18 }}>{r.icon}</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 12 }}>{r.rule}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.4 }}>{r.detail}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="card">
              <div className="section-title">💻 Evaluation Pseudocode</div>
              <div style={{ background: '#0d1117', border: '1px solid #30363d', borderRadius: 'var(--radius-lg)', padding: '16px 20px', overflow: 'auto' }}>
                <pre style={{ fontFamily: 'JetBrains Mono', fontSize: 11, lineHeight: 1.8, color: '#e6edf3', margin: 0, whiteSpace: 'pre-wrap' }}>
                  {incrementLogic.pseudocode.split('\n').map((line, i) => {
                    let color = '#e6edf3'
                    if (line.trim().startsWith('//')) color = '#8b949e'
                    else if (/\b(function|const|let|if|else|return|find)\b/.test(line)) color = '#ff7b72'
                    else if (/\b(true|false|null|undefined)\b/.test(line)) color = '#79c0ff'
                    return <span key={i} style={{ color }}>{line}{'\n'}</span>
                  })}
                </pre>
              </div>
            </div>
          </div>
          <div>
            <div className="card">
              <div className="section-title">🔑 Key Decision Points</div>
              {[
                { n: '1', label: 'Min-pay check', detail: 'Payment received vs minimum due — binary pass/fail' },
                { n: '2', label: 'DPD increment', detail: 'Failed → DPD += 30 (cycle length). DPD never partially increments.' },
                { n: '3', label: 'Level mapping', detail: 'New DPD matched against product group ranges' },
                { n: '4', label: 'Penalty on upgrade', detail: 'Penalty posted ONLY on level transition, not for maintaining' },
                { n: '5', label: 'Late fee every miss', detail: 'Late fee charged every cycle where min-pay is missed' },
                { n: '6', label: 'Irreversible check', detail: 'Level 4 (90+ DPD) is permanent — no reversal path' },
              ].map(d => (
                <div key={d.n} style={{ display: 'flex', gap: 8, padding: '6px 0', borderBottom: '1px solid var(--border-subtle)' }}>
                  <span style={{ background: '#dc2626', color: '#fff', width: 18, height: 18, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, fontWeight: 800, flexShrink: 0 }}>{d.n}</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 11 }}>{d.label}</div>
                    <div style={{ fontSize: 10, color: 'var(--text-muted)', lineHeight: 1.4 }}>{d.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── RESET RULES ── */}
      {activeTab === 'reset' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
          {resetRules.map(rule => (
            <div key={rule.id} className="card" style={{ borderLeft: `4px solid ${rule.color}` }}>
              <div className="flex justify-between items-start" style={{ marginBottom: 6 }}>
                <div>
                  <span style={{ fontSize: 18, marginRight: 6 }}>{rule.icon}</span>
                  <span style={{ fontWeight: 700, fontSize: 14, color: rule.color }}>{rule.name}</span>
                </div>
                <span style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: 'var(--text-muted)' }}>{rule.id}</span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 10 }}><strong>Condition:</strong> {rule.condition}</div>
              {[['Resets To', rule.resetsTo], ['Applicable Up To', rule.applicableUpTo]].map(([k,v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 0', borderBottom: '1px solid var(--border-subtle)', fontSize: 12 }}>
                  <span style={{ color: 'var(--text-muted)' }}>{k}</span>
                  <span style={{ fontWeight: 700, color: rule.color }}>{v}</span>
                </div>
              ))}
              <div style={{ marginTop: 8, fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.5, background: 'var(--bg-base)', padding: '8px 10px', borderRadius: 'var(--radius-sm)' }}>{rule.notes}</div>
            </div>
          ))}
        </div>
      )}

      {/* ── STATUS IMPACT ── */}
      {activeTab === 'status' && (
        <div className="table-container">
          <div className="table-toolbar"><span className="table-title">Delinquency Level → Account/Card Status → System Behaviour</span></div>
          <div className="table-scroll">
            <table>
              <thead>
                <tr><th>Level</th><th>Account</th><th>Card</th><th>Interest</th><th>Auth</th><th>Cash</th><th>Purchase</th><th>Limits</th><th>Collection</th></tr>
              </thead>
              <tbody>
                {statusImpactMap.map(row => (
                  <tr key={row.level}>
                    <td><span style={{ background: row.statusColor + '20', color: row.statusColor, padding: '2px 8px', borderRadius: 'var(--radius-full)', fontSize: 11, fontWeight: 800 }}>{delinquencyLevels[row.level]?.icon} L{row.level}</span></td>
                    <td style={{ fontWeight: 600, fontSize: 11, color: row.statusColor }}>{row.accountStatus}</td>
                    <td style={{ fontSize: 11 }}>{row.cardStatus}</td>
                    <td style={{ fontWeight: 700, fontSize: 11, color: row.interestAction === 'ACCRUE' ? '#4ade80' : '#f87171' }}>{row.interestAction}</td>
                    <td style={{ textAlign: 'center', fontSize: 13 }}>{row.authAllowed ? '✅' : '❌'}</td>
                    <td style={{ textAlign: 'center', fontSize: 13 }}>{row.cashAllowed ? '✅' : '❌'}</td>
                    <td style={{ textAlign: 'center', fontSize: 13 }}>{row.purchaseAllowed ? '✅' : '❌'}</td>
                    <td style={{ textAlign: 'center', fontSize: 13 }}>{row.limitsReduced ? '📉' : '—'}</td>
                    <td style={{ fontSize: 10, color: 'var(--text-secondary)' }}>{row.collectionAction}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── PENALTY SCHEDULE ── */}
      {activeTab === 'penalties' && (
        <div>
          <div className="table-container" style={{ marginBottom: 20 }}>
            <div className="table-toolbar"><span className="table-title">Penalty & Late Fee Schedule — Per Level Transition</span></div>
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>Transition</th><th>Trigger</th>
                    <th style={{ color: '#3563d4' }}>Classic Penalty</th><th style={{ color: '#3563d4' }}>Classic Late Fee</th>
                    <th style={{ color: '#7c3aed' }}>Premium Penalty</th><th style={{ color: '#7c3aed' }}>Premium Late Fee</th>
                  </tr>
                </thead>
                <tbody>
                  {penaltySchedule.map(p => (
                    <tr key={`${p.fromLevel}-${p.toLevel}`}>
                      <td>
                        <span style={{ background: delinquencyLevels[p.fromLevel]?.color + '20', color: delinquencyLevels[p.fromLevel]?.color, padding: '2px 6px', borderRadius: 'var(--radius-sm)', fontSize: 10, fontWeight: 700 }}>L{p.fromLevel}</span>
                        <span style={{ color: 'var(--text-muted)', margin: '0 4px' }}>→</span>
                        <span style={{ background: delinquencyLevels[p.toLevel]?.color + '20', color: delinquencyLevels[p.toLevel]?.color, padding: '2px 6px', borderRadius: 'var(--radius-sm)', fontSize: 10, fontWeight: 700 }}>L{p.toLevel}</span>
                      </td>
                      <td style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{p.trigger}</td>
                      <td style={{ fontFamily: 'JetBrains Mono', fontWeight: 700, color: p.classicPenalty ? '#f87171' : 'var(--text-muted)' }}>₤{p.classicPenalty}</td>
                      <td style={{ fontFamily: 'JetBrains Mono' }}>₤{p.classicLateFee}</td>
                      <td style={{ fontFamily: 'JetBrains Mono', fontWeight: 700, color: p.premiumPenalty ? '#a78bfa' : 'var(--text-muted)' }}>₤{p.premiumPenalty}</td>
                      <td style={{ fontFamily: 'JetBrains Mono' }}>₤{p.premiumLateFee}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          {/* Cumulative penalties comparison */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {productGroupConfig.map(g => {
              const totalP = g.levels.reduce((s,l) => s + l.penaltyAmount, 0)
              const totalL = g.levels.reduce((s,l) => s + l.lateFee, 0)
              return (
                <div key={g.group} className="card" style={{ borderLeft: `4px solid ${g.color}` }}>
                  <div style={{ fontWeight: 700, fontSize: 14, color: g.color, marginBottom: 8 }}>{g.group}</div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    <div style={{ background: 'var(--bg-base)', borderRadius: 'var(--radius-md)', padding: '10px 12px', textAlign: 'center' }}>
                      <div style={{ fontSize: 9, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Total Penalties</div>
                      <div style={{ fontSize: 22, fontWeight: 800, color: '#f87171', fontFamily: 'JetBrains Mono' }}>₤{totalP.toLocaleString()}</div>
                    </div>
                    <div style={{ background: 'var(--bg-base)', borderRadius: 'var(--radius-md)', padding: '10px 12px', textAlign: 'center' }}>
                      <div style={{ fontSize: 9, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Total Late Fees</div>
                      <div style={{ fontSize: 22, fontWeight: 800, color: '#d97706', fontFamily: 'JetBrains Mono' }}>₤{totalL.toLocaleString()}</div>
                    </div>
                  </div>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 8 }}>Products: {g.products.join(' · ')}</div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
