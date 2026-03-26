import { useState } from 'react'
import { autoTriggers, cardStatuses } from '../../data/statusData'
import { StatusModuleNav } from './StatusOverview'

export default function AutoTriggers() {
  const [scopeFilter, setScopeFilter] = useState('all')
  const filtered = scopeFilter === 'all' ? autoTriggers : autoTriggers.filter(t => t.scope.toLowerCase().includes(scopeFilter))

  function getStatusColor(code) {
    const s = cardStatuses.find(s => s.code === code)
    return s ? s.color : 'var(--text-muted)'
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Automatic Status Transitions</h1>
          <p className="page-subtitle">System-driven status changes triggered by business events · {autoTriggers.length} rules configured</p>
        </div>
      </div>

      <StatusModuleNav active="triggers" />

      {/* Filter */}
      <div style={{ display: 'flex', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', overflow: 'hidden', width: 'fit-content', marginBottom: 24 }}>
        {[['all','All Scopes'],['card','Card Only'],['account','Account']].map(([val, label]) => (
          <button key={val} onClick={() => setScopeFilter(val)} style={{ padding: '7px 16px', fontSize: 11, fontWeight: 700, cursor: 'pointer', border: 'none', transition: 'all 0.15s', background: scopeFilter === val ? 'var(--primary-400)' : 'var(--bg-base)', color: scopeFilter === val ? '#fff' : 'var(--text-secondary)' }}>
            {label}
          </button>
        ))}
      </div>

      {/* Timeline-style trigger cards */}
      <div style={{ position: 'relative', paddingLeft: 32 }}>
        {/* Vertical timeline line */}
        <div style={{ position: 'absolute', left: 10, top: 12, bottom: 12, width: 2, background: 'var(--border-subtle)' }} />

        {filtered.map((t, i) => (
          <div key={t.id} style={{ position: 'relative', marginBottom: 20 }}>
            {/* Dot */}
            <div style={{ position: 'absolute', left: -26, top: 16, width: 12, height: 12, borderRadius: '50%', background: t.reversible ? 'var(--primary-400)' : '#dc2626', border: '2px solid var(--bg-base)', zIndex: 1 }} />

            <div className="card" style={{ borderLeft: '4px solid ' + (t.reversible ? 'var(--primary-400)' : '#dc2626') }}>
              {/* Header */}
              <div className="flex justify-between items-start" style={{ marginBottom: 12 }}>
                <div>
                  <div className="flex items-center gap-2" style={{ marginBottom: 4 }}>
                    <span style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: 'var(--text-muted)' }}>{t.id}</span>
                    <span style={{ background: t.reversible ? 'rgba(53,99,212,0.12)' : 'rgba(220,38,38,0.12)', color: t.reversible ? 'var(--primary-200)' : '#f87171', padding: '1px 7px', borderRadius: 'var(--radius-full)', fontSize: 10, fontWeight: 700 }}>
                      {t.reversible ? '↩ Reversible' : '⛔ Irreversible'}
                    </span>
                    <span style={{ background: 'var(--bg-base)', border: '1px solid var(--border-default)', padding: '1px 7px', borderRadius: 'var(--radius-full)', fontSize: 10, fontWeight: 600, color: 'var(--text-secondary)' }}>
                      {t.scope}
                    </span>
                  </div>
                  <div style={{ fontWeight: 700, fontSize: 16 }}>{t.event}</div>
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 4 }}>TRIGGER</div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--gold-300)' }}>{t.trigger}</div>
                </div>
              </div>

              {/* Transition flow */}
              <div className="flex items-center gap-3" style={{ marginBottom: 14, padding: '10px 14px', background: 'var(--bg-base)', borderRadius: 'var(--radius-md)' }}>
                <div>
                  <div style={{ fontSize: 9, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 2 }}>From</div>
                  <span style={{ fontWeight: 700, color: getStatusColor(t.fromStatus), fontSize: 13 }}>{t.fromStatus}</span>
                </div>
                <div style={{ flex: 1, height: 2, background: 'var(--border-default)', position: 'relative' }}>
                  <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', background: 'var(--bg-base)', padding: '0 6px', fontSize: 14 }}>➜</div>
                </div>
                <div>
                  <div style={{ fontSize: 9, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 2 }}>To</div>
                  <span style={{ fontWeight: 700, color: getStatusColor(t.toStatus) || '#ea580c', fontSize: 13 }}>{t.toStatus}</span>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {/* Condition */}
                <div style={{ background: 'rgba(53,99,212,0.06)', border: '1px solid rgba(53,99,212,0.15)', borderRadius: 'var(--radius-md)', padding: '10px 12px' }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--primary-200)', marginBottom: 6 }}>📋 Condition</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{t.condition}</div>
                </div>

                {/* Actions */}
                <div style={{ background: 'rgba(234,88,12,0.06)', border: '1px solid rgba(234,88,12,0.15)', borderRadius: 'var(--radius-md)', padding: '10px 12px' }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#fb923c', marginBottom: 6 }}>⚡ Actions</div>
                  <ul style={{ paddingLeft: 0 }}>
                    {t.actions.map((a, j) => (
                      <li key={j} style={{ fontSize: 11, color: 'var(--text-secondary)', marginBottom: 3, display: 'flex', gap: 6 }}>
                        <span style={{ color: '#fb923c', flexShrink: 0 }}>•</span>{a}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Reverse condition */}
              {t.reversible && t.reverseCondition && (
                <div style={{ marginTop: 10, background: 'rgba(21,128,61,0.06)', border: '1px solid rgba(21,128,61,0.2)', borderRadius: 'var(--radius-md)', padding: '8px 12px', fontSize: 11 }}>
                  <span style={{ color: '#4ade80', fontWeight: 700 }}>↩ Reversal Condition: </span>
                  <span style={{ color: 'var(--text-secondary)' }}>{t.reverseCondition}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
