import { useNavigate, useParams } from 'react-router-dom'
import { mockPendingItems } from '../../data/mockData'
import toast from 'react-hot-toast'
import { useState } from 'react'

export default function TransactionDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [comment, setComment] = useState('')
  const item = mockPendingItems.find(i => i.id === id) || mockPendingItems[0]

  const handleApprove = () => {
    toast.success(`${item.id} approved successfully`)
    navigate('/maker-checker')
  }
  const handleReject = () => {
    if (!comment.trim()) { toast.error('Rejection comment is required'); return }
    toast.error(`${item.id} rejected`)
    navigate('/maker-checker')
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Review Transaction · {item.id}</h1>
          <p className="page-subtitle">{item.type} {item.action} · Submitted by {item.maker}</p>
        </div>
        <button className="btn btn-secondary" onClick={() => navigate('/maker-checker')}>← Back to Queue</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 20 }}>
        {/* Diff View */}
        <div>
          <div className="card" style={{ marginBottom: 16 }}>
            <div className="section-title">📋 Change Summary</div>
            <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
              <span style={{ background: 'rgba(53,99,212,0.12)', color: 'var(--primary-200)', padding: '3px 10px', borderRadius: 'var(--radius-full)', fontSize: 12, fontWeight: 700 }}>{item.type}</span>
              <span style={{ background: item.action === 'CREATE' ? 'rgba(21,128,61,0.12)' : 'rgba(200,150,44,0.12)', color: item.action === 'CREATE' ? '#4ade80' : 'var(--gold-300)', padding: '3px 10px', borderRadius: 'var(--radius-full)', fontSize: 12, fontWeight: 700 }}>{item.action}</span>
            </div>
            <div style={{ fontWeight: 600, marginBottom: 16 }}>{item.entity}</div>

            {/* Diff table */}
            <table className="diff-table">
              <thead>
                <tr>
                  <td className="diff-field" style={{ fontWeight: 700, fontSize: 12, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Field</td>
                  <td style={{ fontWeight: 700, fontSize: 12, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Current Value</td>
                  <td style={{ fontWeight: 700, fontSize: 12, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Proposed Value</td>
                </tr>
              </thead>
              <tbody>
                {Object.entries(item.proposed || {}).map(([field, newVal]) => {
                  const oldVal = item.current ? item.current[field] : null
                  return (
                    <tr key={field}>
                      <td className="diff-field">{field.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase())}</td>
                      <td>{oldVal ? <span className="diff-old">{String(oldVal)}</span> : <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>— (New Record)</span>}</td>
                      <td><span className="diff-new">{String(newVal)}</span></td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {/* Audit Trail */}
          <div className="card">
            <div className="section-title">🕐 Audit Trail</div>
            <div className="timeline">
              {[
                { title: 'Record submitted by Maker', time: new Date(item.submittedAt).toLocaleString(), dot: 'var(--primary-400)' },
                { title: 'Assigned to Checker queue', time: 'Auto-routed +2 min', dot: 'var(--gold-400)' },
                { title: 'Under review', time: 'Now', dot: '#4ade80' },
              ].map((t, i) => (
                <div key={i} className="timeline-item">
                  <div className="timeline-dot" style={{ background: t.dot }} />
                  <div className="timeline-content">
                    <div className="timeline-title">{t.title}</div>
                    <div className="timeline-meta">{t.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action Panel */}
        <div className="card" style={{ height: 'fit-content' }}>
          <div className="section-title">⚡ Checker Action</div>
          <div style={{ background: 'rgba(200,150,44,0.08)', border: '1px solid rgba(200,150,44,0.2)', borderRadius: 'var(--radius-md)', padding: '10px 12px', marginBottom: 16, fontSize: 12, color: 'var(--text-secondary)' }}>
            ⚠️ You cannot approve your own submissions. This was submitted by <strong>{item.maker}</strong>.
          </div>
          <div className="form-field" style={{ marginBottom: 16 }}>
            <label className="form-label">Comment (required for rejection)</label>
            <textarea className="form-textarea" rows={4} placeholder="Add a comment or reason..." value={comment} onChange={e => setComment(e.target.value)} />
          </div>
          <div className="flex flex-col gap-2">
            <button className="btn btn-success" style={{ justifyContent: 'center' }} onClick={handleApprove}>✓ Approve</button>
            <button className="btn btn-danger" style={{ justifyContent: 'center' }} onClick={handleReject}>✕ Reject</button>
            <button className="btn btn-secondary" style={{ justifyContent: 'center' }} onClick={() => navigate('/maker-checker')}>Hold for Later</button>
          </div>
        </div>
      </div>
    </div>
  )
}
