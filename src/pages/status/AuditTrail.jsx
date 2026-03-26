import { useState } from 'react'
import { mockAuditLog, cardStatuses } from '../../data/statusData'
import { StatusModuleNav } from './StatusOverview'

const ROLE_COLORS = {
  SYSTEM:       '#94a3b8',
  ADMIN:        '#a78bfa',
  OPERATIONS:   '#7aa2f7',
  COLLECTIONS:  '#fb923c',
  FRAUD:        '#f87171',
  CUSTOMER_SVC: '#38bdf8',
}

export default function AuditTrail() {
  const [search, setSearch] = useState('')
  const [entityType, setEntityType] = useState('all')
  const [roleFilter, setRoleFilter] = useState('all')

  const filtered = mockAuditLog.filter(entry => {
    const matchType = entityType === 'all' || entry.entityType === entityType
    const matchRole = roleFilter === 'all' || entry.role === roleFilter
    const q = search.toLowerCase()
    const matchSearch = !q || entry.entityId.toLowerCase().includes(q) || entry.changedBy.toLowerCase().includes(q) || entry.reason.toLowerCase().includes(q)
    return matchType && matchRole && matchSearch
  })

  function statusColor(code) {
    const s = cardStatuses.find(s => s.code === code)
    return s ? s.color : 'var(--text-muted)'
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Status Change Audit Trail</h1>
          <p className="page-subtitle">Complete immutable log of all status changes across cards and accounts</p>
        </div>
        <button className="btn btn-secondary btn-sm" style={{ alignSelf: 'flex-end' }}>
          ⬇️ Export CSV
        </button>
      </div>

      <StatusModuleNav active="audit" />

      {/* Audit requirements info box */}
      <div style={{ background: 'rgba(53,99,212,0.06)', border: '1px solid rgba(53,99,212,0.2)', borderRadius: 'var(--radius-lg)', padding: '14px 18px', marginBottom: 24 }}>
        <div style={{ fontWeight: 700, fontSize: 13, color: 'var(--primary-200)', marginBottom: 6 }}>📋 Audit Trail Requirements (CBE / PCI-DSS)</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '6px 20px' }}>
          {[
            ['Retention period', '7 years (mandatory)'],
            ['Immutability', 'Write-once; no DELETE/UPDATE on audit table'],
            ['Captured fields', 'Entity, From, To, Who, Role, When, IP, Method'],
            ['Maker/Checker', 'Both Maker and Checker user IDs recorded'],
            ['System changes', 'Batch job ID and trigger rule code logged'],
            ['Tamper detection', 'SHA-256 hash chain on audit rows'],
          ].map(([k, v]) => (
            <div key={k} style={{ fontSize: 12 }}>
              <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>{k}: </span>
              <span style={{ color: 'var(--text-primary)' }}>{v}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="table-container">
        <div className="table-toolbar" style={{ flexWrap: 'wrap', gap: 10 }}>
          <span className="table-title">Change Log</span>
          <div className="search-input-wrapper">
            <SearchIcon />
            <input className="search-input" placeholder="Search entity, user, reason..."
              value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <div style={{ display: 'flex', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
            {[['all','All'],['Card','Card'],['Account','Account']].map(([val, label]) => (
              <button key={val} onClick={() => setEntityType(val)} style={{ padding: '6px 12px', fontSize: 11, fontWeight: 600, cursor: 'pointer', border: 'none', transition: 'all 0.15s', background: entityType === val ? 'var(--primary-400)' : 'var(--bg-base)', color: entityType === val ? '#fff' : 'var(--text-secondary)' }}>
                {label}
              </button>
            ))}
          </div>
          <div className="select-wrapper">
            <select className="form-select" style={{ minWidth: 140 }} value={roleFilter} onChange={e => setRoleFilter(e.target.value)}>
              <option value="all">All Roles</option>
              {['SYSTEM','ADMIN','OPERATIONS','COLLECTIONS','FRAUD','CUSTOMER_SVC'].map(r => <option key={r}>{r}</option>)}
            </select>
          </div>
          <span style={{ fontSize: 12, color: 'var(--text-muted)', marginLeft: 'auto' }}>{filtered.length} records</span>
        </div>

        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Audit ID</th>
                <th>Timestamp</th>
                <th>Entity</th>
                <th>From Status</th>
                <th>→ To Status</th>
                <th>Changed By</th>
                <th>Role</th>
                <th>Method</th>
                <th>M/C Approved By</th>
                <th>Reason</th>
                <th>IP Address</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(entry => (
                <tr key={entry.id}>
                  <td>
                    <span style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: 'var(--primary-200)' }}>{entry.id}</span>
                  </td>
                  <td>
                    <div style={{ fontSize: 12, fontWeight: 500 }}>{new Date(entry.timestamp).toLocaleDateString('en-GB')}</div>
                    <div style={{ fontSize: 10, color: 'var(--text-muted)', fontFamily: 'JetBrains Mono' }}>{new Date(entry.timestamp).toLocaleTimeString('en-GB')}</div>
                  </td>
                  <td>
                    <div style={{ fontWeight: 600, fontSize: 12 }}>{entry.entityId}</div>
                    <div>
                      <span style={{ background: entry.entityType === 'Card' ? 'rgba(53,99,212,0.12)' : 'rgba(21,128,61,0.12)', color: entry.entityType === 'Card' ? 'var(--primary-200)' : '#4ade80', padding: '1px 6px', borderRadius: 'var(--radius-full)', fontSize: 10, fontWeight: 700 }}>
                        {entry.entityType}
                      </span>
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                      <div style={{ width: 6, height: 6, borderRadius: '50%', background: statusColor(entry.fromStatus), flexShrink: 0 }} />
                      <span style={{ fontSize: 11, fontWeight: 600, color: statusColor(entry.fromStatus) }}>{entry.fromStatus}</span>
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                      <div style={{ width: 6, height: 6, borderRadius: '50%', background: statusColor(entry.toStatus), flexShrink: 0 }} />
                      <span style={{ fontSize: 11, fontWeight: 600, color: statusColor(entry.toStatus) }}>{entry.toStatus}</span>
                    </div>
                  </td>
                  <td>
                    <span style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: 'var(--text-secondary)' }}>{entry.changedBy}</span>
                  </td>
                  <td>
                    <span style={{ background: (ROLE_COLORS[entry.role] || '#94a3b8') + '20', color: ROLE_COLORS[entry.role] || '#94a3b8', padding: '2px 7px', borderRadius: 'var(--radius-full)', fontSize: 10, fontWeight: 700 }}>
                      {entry.role.replace('_',' ')}
                    </span>
                  </td>
                  <td>
                    <span style={{ background: entry.method === 'Auto' ? 'rgba(100,116,139,0.12)' : 'rgba(53,99,212,0.12)', color: entry.method === 'Auto' ? '#94a3b8' : 'var(--primary-200)', padding: '2px 7px', borderRadius: 'var(--radius-full)', fontSize: 10, fontWeight: 700 }}>
                      {entry.method}
                    </span>
                  </td>
                  <td>
                    {entry.makerChecker && entry.checkedBy ? (
                      <div>
                        <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: '#4ade80', fontWeight: 600 }}>{entry.checkedBy}</div>
                        <div style={{ fontSize: 9, color: 'var(--text-muted)' }}>{new Date(entry.checkedAt).toLocaleTimeString('en-GB')}</div>
                      </div>
                    ) : <span style={{ color: 'var(--text-muted)', fontSize: 11 }}>—</span>}
                  </td>
                  <td style={{ maxWidth: 240, whiteSpace: 'normal' }}>
                    <span style={{ fontSize: 11, color: 'var(--text-secondary)', lineHeight: 1.4 }}>{entry.reason}</span>
                  </td>
                  <td>
                    <span style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: 'var(--text-muted)' }}>{entry.ipAddress}</span>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={11} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '40px' }}>No audit records matching filters</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="table-footer">
          <span>{filtered.length} of {mockAuditLog.length} entries shown</span>
          <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>🔒 Audit log is immutable — no edits permitted</div>
        </div>
      </div>
    </div>
  )
}

function SearchIcon() {
  return (
    <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" style={{ position: 'absolute', left: 10, color: 'var(--text-muted)' }}>
      <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
    </svg>
  )
}
