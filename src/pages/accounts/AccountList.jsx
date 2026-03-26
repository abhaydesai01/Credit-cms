import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { mockAccounts } from '../../data/mockData'

export default function AccountList() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')

  const filtered = mockAccounts.filter(a => {
    const matchType = typeFilter === 'all' || a.type === typeFilter
    const q = search.toLowerCase()
    const matchSearch = !q || a.customerName.toLowerCase().includes(q) || a.accountNumber.includes(q)
    return matchType && matchSearch
  })

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Accounts</h1>
          <p className="page-subtitle">{mockAccounts.length} accounts · {mockAccounts.filter(a => a.status === 'active').length} active</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/accounts/new')}>
          <PlusIcon /> New Account
        </button>
      </div>

      <div className="table-container">
        <div className="table-toolbar">
          <span className="table-title">Account Registry</span>
          <div className="search-input-wrapper">
            <SearchIcon />
            <input className="search-input" placeholder="Search by customer or account number..."
              value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <div className="select-wrapper">
            <select className="form-select" style={{ minWidth: 130 }} value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
              <option value="all">All Types</option>
              <option value="Classic">Classic</option>
              <option value="Gold">Gold</option>
              <option value="Platinum">Platinum</option>
              <option value="Business">Business</option>
            </select>
          </div>
        </div>

        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Account ID</th>
                <th>Account Number</th>
                <th>Customer</th>
                <th>Type</th>
                <th>Currency</th>
                <th>Total Limit</th>
                <th>Utilisation</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(a => {
                const util = Math.round((a.usedLimit / a.creditLimit) * 100)
                return (
                  <tr key={a.id}>
                    <td><span className="font-mono text-xs" style={{ color: 'var(--primary-200)' }}>{a.id}</span></td>
                    <td><span className="font-mono text-xs">{a.accountNumber}</span></td>
                    <td>
                      <div style={{ fontWeight: 600 }}>{a.customerName}</div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{a.customerId}</div>
                    </td>
                    <td><TypeBadge type={a.type} /></td>
                    <td><span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)' }}>{a.currency}</span></td>
                    <td style={{ fontWeight: 700 }}>{a.creditLimit.toLocaleString()}</td>
                    <td>
                      <div className="limit-gauge">
                        <div className="flex justify-between text-xs text-muted mb-2" style={{ marginBottom: 4 }}>
                          <span>{a.usedLimit.toLocaleString()} used</span>
                          <span>{util}%</span>
                        </div>
                        <div className="limit-gauge-bar">
                          <div className={`limit-gauge-fill ${util >= 90 ? 'high' : util >= 70 ? 'medium' : 'low'}`} style={{ width: `${util}%` }} />
                        </div>
                      </div>
                    </td>
                    <td><StatusBadge status={a.status} /></td>
                    <td>
                      <div className="flex gap-2">
                        <button className="btn btn-ghost btn-sm btn-icon" onClick={() => navigate(`/accounts/${a.id}/edit`)}><EyeIcon /></button>
                        <button className="btn btn-ghost btn-sm btn-icon" onClick={() => navigate(`/accounts/${a.id}/edit`)}><EditIcon /></button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <div className="table-footer">
          <span>Showing {filtered.length} of {mockAccounts.length} accounts</span>
        </div>
      </div>
    </div>
  )
}

function TypeBadge({ type }) {
  const map = {
    Classic: { bg: 'rgba(100,116,139,0.15)', color: 'var(--gray-400)' },
    Gold: { bg: 'rgba(200,150,44,0.15)', color: 'var(--gold-300)' },
    Platinum: { bg: 'rgba(53,99,212,0.15)', color: 'var(--primary-200)' },
    Business: { bg: 'rgba(21,128,61,0.15)', color: '#4ade80' },
  }
  const s = map[type] || map.Classic
  return <span style={{ background: s.bg, color: s.color, padding: '3px 9px', borderRadius: 'var(--radius-full)', fontSize: 11, fontWeight: 700 }}>{type}</span>
}
function StatusBadge({ status }) {
  const map = { active: 'badge-active', suspended: 'badge-blocked', inactive: 'badge-inactive' }
  return <span className={`badge ${map[status] || 'badge-inactive'}`}>{status.charAt(0).toUpperCase() + status.slice(1)}</span>
}
function SearchIcon() { return <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" style={{ position:'absolute', left:10, color:'var(--text-muted)' }}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg> }
function PlusIcon() { return <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg> }
function EyeIcon() { return <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg> }
function EditIcon() { return <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg> }
