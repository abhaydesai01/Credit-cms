import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { mockCards } from '../../data/mockData'

export default function CardList() {
  const navigate = useNavigate()
  const [typeFilter, setTypeFilter] = useState('all')
  const filtered = typeFilter === 'all' ? mockCards : mockCards.filter(c => c.cardType === typeFilter)

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Cards</h1>
          <p className="page-subtitle">{mockCards.length} total cards · Primary &amp; Supplementary</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/cards/new')}><PlusIcon /> Issue Card</button>
      </div>
      <div className="table-container">
        <div className="table-toolbar">
          <span className="table-title">Card Registry</span>
          <div style={{ display: 'flex', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
            {[['all', 'All'], ['Primary', 'Primary'], ['Supplementary', 'Supplementary']].map(([val, label]) => (
              <button key={val} onClick={() => setTypeFilter(val)} style={{ padding: '6px 14px', fontSize: 11, fontWeight: 600, cursor: 'pointer', border: 'none', transition: 'all 0.15s', background: typeFilter === val ? 'var(--primary-400)' : 'var(--bg-base)', color: typeFilter === val ? '#fff' : 'var(--text-secondary)' }}>
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Card ID</th>
                <th>Card Number</th>
                <th>Cardholder</th>
                <th>Type</th>
                <th>Account Type</th>
                <th>Card Limit</th>
                <th>Utilisation</th>
                <th>Expiry</th>
                <th>Network</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(c => {
                const util = Math.round((c.usedLimit / c.cardLimit) * 100)
                return (
                  <tr key={c.id}>
                    <td><span className="font-mono text-xs" style={{ color: 'var(--primary-200)' }}>{c.id}</span></td>
                    <td><span className="font-mono" style={{ fontSize: 13, letterSpacing: '0.08em' }}>{c.cardNumber}</span></td>
                    <td>
                      <div style={{ fontWeight: 600 }}>{c.customerName}</div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{c.embossName}</div>
                    </td>
                    <td>
                      <span className={`badge ${c.cardType === 'Primary' ? 'badge-primary' : 'badge-supplementary'}`}>{c.cardType}</span>
                    </td>
                    <td style={{ color: 'var(--text-secondary)' }}>{c.accountType}</td>
                    <td style={{ fontWeight: 700 }}>{c.cardLimit.toLocaleString()}</td>
                    <td>
                      <div style={{ minWidth: 80 }}>
                        <div className="limit-gauge-bar">
                          <div className={`limit-gauge-fill ${util >= 90 ? 'high' : util >= 70 ? 'medium' : 'low'}`} style={{ width: `${util}%` }} />
                        </div>
                        <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>{util}%</div>
                      </div>
                    </td>
                    <td className="font-mono">{c.expiry}</td>
                    <td style={{ color: 'var(--text-secondary)' }}>{c.network}</td>
                    <td><span className={`badge ${c.status === 'active' ? 'badge-active' : 'badge-blocked'}`}>{c.status}</span></td>
                    <td>
                      <div className="flex gap-2">
                        <button className="btn btn-ghost btn-sm btn-icon" onClick={() => navigate(`/cards/${c.id}/edit`)} title="Edit"><EditIcon /></button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <div className="table-footer">
          <span>Showing {filtered.length} of {mockCards.length} cards</span>
        </div>
      </div>
    </div>
  )
}

function PlusIcon() { return <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg> }
function EditIcon() { return <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg> }
