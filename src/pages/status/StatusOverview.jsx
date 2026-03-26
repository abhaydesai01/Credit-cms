import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { cardStatuses, accountStatuses } from '../../data/statusData'

const statusNavItems = [
  { key: 'overview',   label: '📋 Overview',          href: '/status/overview'  },
  { key: 'matrix',     label: '🔀 Transition Matrix',  href: '/status/matrix'    },
  { key: 'triggers',   label: '⚡ Auto Triggers',      href: '/status/triggers'  },
  { key: 'audit',      label: '🕐 Audit Trail',        href: '/status/audit'     },
]

export function StatusModuleNav({ active }) {
  const navigate = useNavigate()
  return (
    <div className="flex gap-1 mb-6" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', padding: 4, width: 'fit-content' }}>
      {statusNavItems.map(item => (
        <button key={item.key} onClick={() => navigate(item.href)}
          style={{
            padding: '7px 16px', borderRadius: 'var(--radius-md)', fontSize: 12, fontWeight: 700, cursor: 'pointer', border: 'none', transition: 'all 0.15s',
            background: active === item.key ? 'linear-gradient(135deg, var(--primary-400), var(--primary-300))' : 'transparent',
            color: active === item.key ? '#fff' : 'var(--text-secondary)',
          }}>
          {item.label}
        </button>
      ))}
    </div>
  )
}

export default function StatusOverview() {
  const [scope, setScope] = useState('card')
  const statuses = scope === 'card' ? cardStatuses : accountStatuses

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Status Management</h1>
          <p className="page-subtitle">Complete status lifecycle, behaviour rules, and transition control</p>
        </div>
      </div>

      <StatusModuleNav active="overview" />

      {/* Scope toggle */}
      <div style={{ display: 'flex', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', overflow: 'hidden', width: 'fit-content', marginBottom: 24 }}>
        {[['card','💳 Card Statuses'],['account','🏦 Account Statuses']].map(([val, label]) => (
          <button key={val} onClick={() => setScope(val)} style={{ padding: '8px 20px', fontSize: 12, fontWeight: 700, cursor: 'pointer', border: 'none', transition: 'all 0.15s', background: scope === val ? 'var(--primary-400)' : 'var(--bg-base)', color: scope === val ? '#fff' : 'var(--text-secondary)' }}>
            {label}
          </button>
        ))}
      </div>

      {/* Status cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 14, marginBottom: 28 }}>
        {statuses.map(s => (
          <StatusCard key={s.code} status={s} />
        ))}
      </div>

      {/* Behaviour Rules matrix */}
      <div className="table-container">
        <div className="table-toolbar">
          <span className="table-title">Status Behaviour Rules</span>
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{scope === 'card' ? 'Card' : 'Account'} status → system behaviour mapping</span>
        </div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Status</th>
                <th>Category</th>
                <th>Blocks Transactions</th>
                <th>Stops Interest</th>
                <th>Waives Fees</th>
                <th>Triggers Notification</th>
                {scope === 'card' && <th>Allowed Channels</th>}
                <th>Definition</th>
              </tr>
            </thead>
            <tbody>
              {statuses.map(s => (
                <tr key={s.code}>
                  <td>
                    <div className="flex items-center gap-2">
                      <div style={{ width: 8, height: 8, borderRadius: '50%', background: s.color, flexShrink: 0 }} />
                      <span style={{ fontWeight: 700, fontSize: 13, color: s.color }}>{s.label}</span>
                    </div>
                    <div style={{ fontSize: 10, fontFamily: 'JetBrains Mono', color: 'var(--text-muted)', marginTop: 2 }}>{s.code}</div>
                  </td>
                  <td>
                    <span style={{ background: 'var(--bg-base)', border: '1px solid var(--border-default)', padding: '2px 8px', borderRadius: 'var(--radius-full)', fontSize: 11, color: 'var(--text-secondary)', fontWeight: 600 }}>
                      {s.category}
                    </span>
                  </td>
                  <td style={{ textAlign: 'center' }}><BoolCell val={s.blocksTxn} /></td>
                  <td style={{ textAlign: 'center' }}><BoolCell val={s.stopsInterest} /></td>
                  <td style={{ textAlign: 'center' }}><BoolCell val={s.waivesFees} /></td>
                  <td style={{ textAlign: 'center' }}><BoolCell val={s.triggersNotification} /></td>
                  {scope === 'card' && (
                    <td>
                      {s.allowedChannels && s.allowedChannels.length > 0 ? (
                        <div className="flex gap-1 flex-wrap">
                          {s.allowedChannels.map(ch => (
                            <span key={ch} style={{ background: 'rgba(53,99,212,0.12)', color: 'var(--primary-200)', padding: '1px 6px', borderRadius: 'var(--radius-sm)', fontSize: 10, fontWeight: 700 }}>{ch}</span>
                          ))}
                        </div>
                      ) : <span style={{ color: 'var(--text-muted)', fontSize: 11 }}>None</span>}
                    </td>
                  )}
                  <td style={{ fontSize: 12, color: 'var(--text-secondary)', maxWidth: 280, whiteSpace: 'normal', lineHeight: 1.4 }}>{s.definition}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function StatusCard({ status: s }) {
  return (
    <div className="card" style={{ borderLeft: `4px solid ${s.color}` }}>
      <div className="flex justify-between items-center" style={{ marginBottom: 8 }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: s.color }}>{s.label}</div>
          <div style={{ fontSize: 10, fontFamily: 'JetBrains Mono', color: 'var(--text-muted)' }}>{s.code}</div>
        </div>
        <span style={{ background: 'var(--bg-base)', border: '1px solid var(--border-default)', padding: '2px 7px', borderRadius: 'var(--radius-full)', fontSize: 10, color: 'var(--text-secondary)', fontWeight: 600 }}>{s.category}</span>
      </div>
      <p style={{ fontSize: 11, color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: 10 }}>{s.definition}</p>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {s.blocksTxn && <Chip label="Blocks Txn" color="#dc2626" />}
        {s.stopsInterest && <Chip label="No Interest" color="#16a34a" />}
        {s.waivesFees && <Chip label="Fees Waived" color="#0284c7" />}
        {s.triggersNotification && <Chip label="Notifies" color="#d97706" />}
        {s.requiresStepUp && <Chip label="Step-Up Auth" color="#7c3aed" />}
        {s.partialBlock && <Chip label="Partial Block" color="#ea580c" />}
      </div>
    </div>
  )
}

function Chip({ label, color }) {
  return <span style={{ background: color + '1a', color, border: `1px solid ${color}44`, padding: '2px 7px', borderRadius: 'var(--radius-full)', fontSize: 10, fontWeight: 700 }}>{label}</span>
}

function BoolCell({ val }) {
  return val
    ? <span style={{ color: '#f87171', fontWeight: 700, fontSize: 13 }}>✓</span>
    : <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>—</span>
}
