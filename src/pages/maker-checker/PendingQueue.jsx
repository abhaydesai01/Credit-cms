import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { mockPendingItems } from '../../data/mockData'
import toast from 'react-hot-toast'

export default function PendingQueue() {
  const navigate = useNavigate()
  const [items, setItems] = useState(mockPendingItems)
  const [filter, setFilter] = useState('all')

  const filtered = filter === 'all' ? items : items.filter(i => i.type === filter)

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Maker / Checker Queue</h1>
          <p className="page-subtitle">{items.filter(i => i.status === 'pending').length} items pending approval · Logged in as: Checker Mohamed</p>
        </div>
      </div>

      <div className="flex gap-2" style={{ marginBottom: 20 }}>
        {['all', 'Customer', 'Account', 'Card'].map(f => (
          <button key={f} onClick={() => setFilter(f)} className={`btn btn-sm ${filter === f ? 'btn-primary' : 'btn-secondary'}`}>{f === 'all' ? 'All Types' : f}</button>
        ))}
      </div>

      <div className="table-container">
        <div className="table-toolbar">
          <span className="table-title">Pending Approvals</span>
        </div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Ref ID</th>
                <th>Type</th>
                <th>Action</th>
                <th>Description</th>
                <th>Maker</th>
                <th>Submitted</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(item => (
                <tr key={item.id}>
                  <td><span className="font-mono text-xs" style={{ color: 'var(--primary-200)' }}>{item.id}</span></td>
                  <td>
                    <span style={{ background: 'rgba(53,99,212,0.12)', color: 'var(--primary-200)', padding: '2px 8px', borderRadius: 'var(--radius-full)', fontSize: 11, fontWeight: 700 }}>
                      {item.type}
                    </span>
                  </td>
                  <td>
                    <span style={{ background: item.action === 'CREATE' ? 'rgba(21,128,61,0.12)' : 'rgba(200,150,44,0.12)', color: item.action === 'CREATE' ? '#4ade80' : 'var(--gold-300)', padding: '2px 8px', borderRadius: 'var(--radius-full)', fontSize: 11, fontWeight: 700 }}>
                      {item.action}
                    </span>
                  </td>
                  <td style={{ maxWidth: 240 }}><div style={{ fontWeight: 500, fontSize: 13 }}>{item.entity}</div></td>
                  <td style={{ color: 'var(--text-secondary)', fontFamily: 'JetBrains Mono', fontSize: 12 }}>{item.maker}</td>
                  <td style={{ color: 'var(--text-secondary)', fontSize: 12 }}>{new Date(item.submittedAt).toLocaleString('en-GB', { dateStyle: 'short', timeStyle: 'short' })}</td>
                  <td>
                    <span style={{ background: item.priority === 'high' ? 'rgba(185,28,28,0.12)' : item.priority === 'normal' ? 'rgba(53,99,212,0.1)' : 'rgba(100,116,139,0.1)', color: item.priority === 'high' ? '#f87171' : item.priority === 'normal' ? 'var(--primary-200)' : 'var(--text-muted)', padding: '2px 8px', borderRadius: 'var(--radius-full)', fontSize: 11, fontWeight: 700 }}>
                      {item.priority}
                    </span>
                  </td>
                  <td><span className="badge badge-pending">Pending</span></td>
                  <td>
                    <div className="flex gap-2">
                      <button className="btn btn-secondary btn-sm" onClick={() => navigate(`/maker-checker/${item.id}`)}>Review</button>
                      <button className="btn btn-success btn-sm" onClick={() => { setItems(prev => prev.filter(i => i.id !== item.id)); toast.success(`${item.id} approved`) }}>✓</button>
                      <button className="btn btn-danger btn-sm" onClick={() => { setItems(prev => prev.filter(i => i.id !== item.id)); toast.error(`${item.id} rejected`) }}>✕</button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={9} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '40px' }}>No pending items</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
