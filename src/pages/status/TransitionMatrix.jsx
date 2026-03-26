import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { cardStatuses, transitionMatrix } from '../../data/statusData'
import { StatusModuleNav } from './StatusOverview'

const ALL_ROLES = ['SYSTEM', 'ADMIN', 'OPERATIONS', 'COLLECTIONS', 'FRAUD', 'CUSTOMER_SVC']
const ROLE_COLORS = {
  SYSTEM:       { bg: 'rgba(100,116,139,0.15)', color: '#94a3b8' },
  ADMIN:        { bg: 'rgba(124,58,237,0.15)',  color: '#a78bfa' },
  OPERATIONS:   { bg: 'rgba(53,99,212,0.15)',   color: 'var(--primary-200)' },
  COLLECTIONS:  { bg: 'rgba(234,88,12,0.15)',   color: '#fb923c' },
  FRAUD:        { bg: 'rgba(220,38,38,0.15)',   color: '#f87171' },
  CUSTOMER_SVC: { bg: 'rgba(2,132,199,0.15)',   color: '#38bdf8' },
}

export default function TransitionMatrix() {
  const [highlightRole, setHighlightRole] = useState(null)
  const [showManualOnly, setShowManualOnly] = useState(false)

  // Build FROM × TO matrix
  const allCodes = cardStatuses.map(s => s.code)

  // Lookup all transitions for a from→to pair
  function getCell(fromCode, toCode) {
    const row = transitionMatrix.find(r => r.from === fromCode)
    if (!row) return null
    return row.transitions.find(t => t.to === toCode) || null
  }

  function statusLabel(code) {
    return cardStatuses.find(s => s.code === code) || { label: code, color: 'var(--text-muted)' }
  }

  const filteredMatrix = transitionMatrix.filter(row => {
    if (!showManualOnly) return true
    return row.transitions.some(t => t.method !== 'Auto')
  })

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Status Transition Matrix</h1>
          <p className="page-subtitle">Role-based access control for all status transitions · Card statuses</p>
        </div>
      </div>

      <StatusModuleNav active="matrix" />

      {/* Role legend + filters */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', marginBottom: 20 }}>
        <div className="flex gap-2 flex-wrap">
          {ALL_ROLES.map(role => {
            const rc = ROLE_COLORS[role]
            return (
              <button key={role} onClick={() => setHighlightRole(highlightRole === role ? null : role)}
                style={{ background: highlightRole === role ? rc.bg : 'var(--bg-card)', border: `1px solid ${highlightRole === role ? rc.color : 'var(--border-default)'}`, color: highlightRole === role ? rc.color : 'var(--text-secondary)', padding: '5px 12px', borderRadius: 'var(--radius-full)', fontSize: 11, fontWeight: 700, cursor: 'pointer', transition: 'all 0.15s' }}>
                {role.replace('_', ' ')}
              </button>
            )
          })}
        </div>
        <label className="flex items-center gap-2" style={{ fontSize: 12, color: 'var(--text-secondary)', cursor: 'pointer', marginLeft: 'auto' }}>
          <input type="checkbox" checked={showManualOnly} onChange={e => setShowManualOnly(e.target.checked)} />
          Manual transitions only
        </label>
      </div>

      {/* Transition detail rows */}
      {filteredMatrix.map(row => {
        const fromStatus = statusLabel(row.from)
        const visibleTransitions = showManualOnly ? row.transitions.filter(t => t.method !== 'Auto') : row.transitions
        if (visibleTransitions.length === 0) return null
        return (
          <div key={row.from} className="card" style={{ marginBottom: 12, borderLeft: `4px solid ${fromStatus.color}` }}>
            <div className="flex items-center gap-3" style={{ marginBottom: 12 }}>
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: fromStatus.color }} />
              <div style={{ fontWeight: 700, fontSize: 15, color: fromStatus.color }}>{fromStatus.label}</div>
              <div style={{ fontSize: 10, fontFamily: 'JetBrains Mono', color: 'var(--text-muted)', marginLeft: -4 }}>{row.from}</div>
              {row.transitions.length === 0 && <span style={{ fontSize: 11, color: '#f87171', fontWeight: 700, marginLeft: 8 }}>⛔ Terminal Status</span>}
            </div>
            {visibleTransitions.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {visibleTransitions.map((t, i) => {
                  const toStatus = statusLabel(t.to)
                  const isHighlighted = !highlightRole || t.roles.includes(highlightRole)
                  return (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', background: isHighlighted ? 'var(--bg-base)' : 'rgba(0,0,0,0.15)', borderRadius: 'var(--radius-md)', border: `1px solid ${isHighlighted ? 'var(--border-default)' : 'transparent'}`, opacity: isHighlighted ? 1 : 0.3, transition: 'all 0.15s' }}>
                      {/* Arrow */}
                      <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>→</span>
                      {/* To status */}
                      <div style={{ minWidth: 130 }}>
                        <div style={{ fontWeight: 700, fontSize: 12, color: toStatus.color }}>{toStatus.label}</div>
                        <div style={{ fontSize: 9, fontFamily: 'JetBrains Mono', color: 'var(--text-muted)' }}>{t.to}</div>
                      </div>
                      {/* Method */}
                      <span style={{ background: t.method === 'Auto' ? 'rgba(100,116,139,0.15)' : 'rgba(53,99,212,0.12)', color: t.method === 'Auto' ? '#94a3b8' : 'var(--primary-200)', padding: '2px 8px', borderRadius: 'var(--radius-full)', fontSize: 10, fontWeight: 700, minWidth: 100, textAlign: 'center' }}>
                        {t.method}
                      </span>
                      {/* Maker/Checker */}
                      {t.makerChecker && (
                        <span style={{ background: 'rgba(200,150,44,0.12)', color: 'var(--gold-300)', padding: '2px 8px', borderRadius: 'var(--radius-full)', fontSize: 10, fontWeight: 700 }}>
                          M/C Required
                        </span>
                      )}
                      {/* Roles */}
                      <div className="flex gap-2 flex-wrap" style={{ marginLeft: 8 }}>
                        {t.roles.map(role => {
                          const rc = ROLE_COLORS[role]
                          return (
                            <span key={role} style={{ background: rc.bg, color: rc.color, padding: '2px 8px', borderRadius: 'var(--radius-full)', fontSize: 10, fontWeight: 700 }}>
                              {role.replace('_', ' ')}
                            </span>
                          )
                        })}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )
      })}

      {/* Summary legend */}
      <div className="card mt-4">
        <div className="section-title">📖 Legend</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 10 }}>
          {[
            { label: 'Auto', desc: 'Triggered by system batch or real-time engine. No human action needed.' },
            { label: 'Auto/Manual', desc: 'System triggers automatically, but authorised role can also trigger manually.' },
            { label: 'Manual', desc: 'Requires explicit action by an authorised role in the GUI or API.' },
            { label: 'M/C Required', desc: 'Maker/Checker: entry by one user, approval required by a second authorised user.' },
          ].map(({ label, desc }) => (
            <div key={label} style={{ padding: '8px 12px', background: 'var(--bg-base)', borderRadius: 'var(--radius-md)' }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 3 }}>{label}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
