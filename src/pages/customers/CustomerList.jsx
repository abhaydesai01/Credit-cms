import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { mockCustomers } from '../../data/mockData'

export default function CustomerList() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [searchMode, setSearchMode] = useState('name') // name | nid | passport
  const [statusFilter, setStatusFilter] = useState('all')
  const [page, setPage] = useState(1)
  const perPage = 8

  const filtered = mockCustomers.filter(c => {
    const matchStatus = statusFilter === 'all' || c.status === statusFilter
    const q = search.toLowerCase()
    let matchSearch = true
    if (q) {
      if (searchMode === 'nid') matchSearch = c.nationalId.includes(q)
      else if (searchMode === 'passport') matchSearch = c.passport.toLowerCase().includes(q)
      else matchSearch = c.fullNameEn.toLowerCase().includes(q) || c.fullNameAr.includes(q)
    }
    return matchStatus && matchSearch
  })

  const totalPages = Math.ceil(filtered.length / perPage)
  const paginated = filtered.slice((page - 1) * perPage, page * perPage)

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Customers</h1>
          <p className="page-subtitle">{mockCustomers.length} total customers · {mockCustomers.filter(c => c.status === 'active').length} active</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/customers/new')}>
          <PlusIcon /> New Customer
        </button>
      </div>

      <div className="table-container">
        <div className="table-toolbar">
          <span className="table-title">Customer Registry</span>

          {/* Search Mode Toggle */}
          <div className="flex gap-2 items-center">
            <div style={{ display: 'flex', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
              {[['name','Name'],['nid','National ID'],['passport','Passport']].map(([val, label]) => (
                <button key={val} onClick={() => { setSearchMode(val); setSearch('') }}
                  style={{
                    padding: '6px 12px', fontSize: 11, fontWeight: 600, cursor: 'pointer', border: 'none',
                    background: searchMode === val ? 'var(--primary-400)' : 'var(--bg-base)',
                    color: searchMode === val ? '#fff' : 'var(--text-secondary)',
                    transition: 'all 0.15s',
                  }}>
                  {label}
                </button>
              ))}
            </div>
            <div className="search-input-wrapper">
              <SearchIcon />
              <input
                className="search-input"
                placeholder={searchMode === 'nid' ? 'Search 14-digit NID...' : searchMode === 'passport' ? 'Search passport...' : 'Search customer name...'}
                value={search}
                onChange={e => { setSearch(e.target.value); setPage(1) }}
              />
            </div>
          </div>

          <div className="select-wrapper">
            <select className="form-select" style={{ minWidth: 130 }} value={statusFilter} onChange={e => { setStatusFilter(e.target.value); setPage(1) }}>
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="pending">Pending</option>
              <option value="blocked">Blocked</option>
            </select>
          </div>
        </div>

        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Customer ID</th>
                <th>Full Name</th>
                <th>National ID</th>
                <th>Passport</th>
                <th>Mobile</th>
                <th>City</th>
                <th>Accounts</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr><td colSpan={9} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '40px' }}>No customers found</td></tr>
              ) : paginated.map(c => (
                <tr key={c.id}>
                  <td><span className="font-mono text-xs" style={{ color: 'var(--primary-200)' }}>{c.id}</span></td>
                  <td>
                    <div style={{ fontWeight: 600 }}>{c.fullNameEn}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', direction: 'rtl' }}>{c.fullNameAr}</div>
                  </td>
                  <td><span className="font-mono text-xs">{c.nationalId}</span></td>
                  <td><span className="font-mono text-xs">{c.passport}</span></td>
                  <td style={{ color: 'var(--text-secondary)' }}>{c.mobile}</td>
                  <td style={{ color: 'var(--text-secondary)' }}>{c.city}</td>
                  <td>
                    <span style={{ background: 'var(--primary-50)', color: 'var(--primary-400)', padding: '2px 8px', borderRadius: 'var(--radius-full)', fontSize: 11, fontWeight: 700 }}>
                      {c.accounts.length}
                    </span>
                  </td>
                  <td><StatusBadge status={c.status} /></td>
                  <td>
                    <div className="flex gap-2">
                      <button className="btn btn-ghost btn-sm btn-icon" title="View" onClick={() => navigate(`/customers/${c.id}/edit`)}><EyeIcon /></button>
                      <button className="btn btn-ghost btn-sm btn-icon" title="Edit" onClick={() => navigate(`/customers/${c.id}/edit`)}><EditIcon /></button>
                      <button className="btn btn-ghost btn-sm btn-icon" title="New Card" onClick={() => navigate('/cards/new')}><CardAddIcon /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="table-footer">
          <span>Showing {paginated.length} of {filtered.length} customers</span>
          <div className="pagination">
            <button className="page-btn" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>‹</button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <button key={p} className={`page-btn ${page === p ? 'active' : ''}`} onClick={() => setPage(p)}>{p}</button>
            ))}
            <button className="page-btn" onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}>›</button>
          </div>
        </div>
      </div>
    </div>
  )
}

function StatusBadge({ status }) {
  const map = { active: 'badge-active', pending: 'badge-pending', blocked: 'badge-blocked', inactive: 'badge-inactive' }
  return <span className={`badge ${map[status] || 'badge-inactive'}`}>{status.charAt(0).toUpperCase() + status.slice(1)}</span>
}

function SearchIcon() { return <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" style={{ position:'absolute', left:10, color:'var(--text-muted)' }}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg> }
function PlusIcon() { return <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg> }
function EyeIcon() { return <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg> }
function EditIcon() { return <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg> }
function CardAddIcon() { return <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/><line x1="12" y1="15" x2="12" y2="19"/><line x1="10" y1="17" x2="14" y2="17"/></svg> }
