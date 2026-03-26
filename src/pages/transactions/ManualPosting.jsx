import { useState, useRef } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { mockTransactions } from '../../data/transactionData'
import { mockAccounts, mockCards } from '../../data/mockData'
import { TxModuleNav } from './TransactionCatalogue'

const POSTING_TYPES = [
  { code: 'MANUAL_DEBIT',   label: 'Manual Debit',    icon: '➖', color: '#dc2626', desc: 'Post a debit charge to a card account (fee, penalty, adjustment).' },
  { code: 'MANUAL_CREDIT',  label: 'Manual Credit',   icon: '➕', color: '#16a34a', desc: 'Post a credit to a card account (refund, fee reversal, goodwill).' },
  { code: 'FEE_WAIVER',     label: 'Fee Waiver',      icon: '🎁', color: '#7c3aed', desc: 'Reverse a fee charge previously posted to the account.' },
  { code: 'INTEREST_ADJ',   label: 'Interest Adj.',   icon: '📉', color: '#d97706', desc: 'Adjust interest charges on the outstanding balance.' },
  { code: 'OFFLINE_FILE',   label: 'Offline File Upload', icon: '📂', color: '#0284c7', desc: 'Upload an offline batch file for bulk debit/credit posting.' },
]

const REASON_CODES = [
  'Customer Goodwill Gesture', 'System Error Correction', 'Fee Reversal – Customer Request',
  'Fraud Chargeback Posting', 'Duplicate Transaction Reversal', 'Interest Waiver – Hardship',
  'Regulatory Adjustment – CBE Order', 'Manual Interchange Posting', 'Write-Off Recovery Posting',
  'Other (specify in notes)',
]

export default function ManualPosting() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('manual')
  const [postingType, setPostingType] = useState(null)
  const [dragOver, setDragOver] = useState(false)
  const [uploadedFile, setUploadedFile] = useState(null)
  const [uploaded, setUploaded] = useState(false)
  const [uploadLines, setUploadLines] = useState([])
  const fileInputRef = useRef()
  const { register, handleSubmit, watch, formState: { errors }, reset } = useForm()

  const watchCard = watch('cardId')
  const selectedCard = mockCards.find(c => c.id === watchCard)
  const linkedAccount = selectedCard ? mockAccounts.find(a => a.id === selectedCard.accountId) : null

  const onSubmit = (data) => {
    toast.success(`${postingType.label} of ₤${Number(data.amount).toLocaleString()} submitted for Checker approval → TXN-${Math.floor(Math.random() * 9000 + 1000)}`)
    reset()
    setPostingType(null)
  }

  function handleFileDrop(e) {
    e.preventDefault()
    setDragOver(false)
    const file = e.dataTransfer?.files[0] || e.target.files?.[0]
    if (!file) return
    setUploadedFile(file)
    // Simulate parsing
    const mockLines = [
      { ref: 'TXN-B001', card: 'CARD-001', type: 'D', amount: 1200, reason: 'Annual Fee' },
      { ref: 'TXN-B002', card: 'CARD-002', type: 'C', amount: 500,  reason: 'Fee Waiver' },
      { ref: 'TXN-B003', card: 'CARD-003', type: 'D', amount: 350,  reason: 'Cash Advance Fee' },
      { ref: 'TXN-B004', card: 'CARD-001', type: 'C', amount: 2000, reason: 'Duplicate Reversal' },
    ]
    setUploadLines(mockLines)
  }

  function handleConfirmUpload() {
    setUploaded(true)
    toast.success(`${uploadLines.length} records submitted for Checker review from ${uploadedFile.name}`)
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Manual Debit / Credit Posting</h1>
          <p className="page-subtitle">GUI manual adjustment · Offline batch file upload · Maker/Checker required for all postings</p>
        </div>
      </div>

      <TxModuleNav active="posting" />

      {/* Tabs */}
      <div style={{ display: 'flex', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', overflow: 'hidden', width: 'fit-content', marginBottom: 24 }}>
        {[['manual','✍️ Manual Posting'],['upload','📂 File Upload'],['history','📋 Recent Postings']].map(([val, label]) => (
          <button key={val} onClick={() => setActiveTab(val)} style={{ padding: '8px 20px', fontSize: 12, fontWeight: 700, cursor: 'pointer', border: 'none', transition: 'all 0.15s', background: activeTab === val ? 'var(--primary-400)' : 'var(--bg-base)', color: activeTab === val ? '#fff' : 'var(--text-secondary)' }}>
            {label}
          </button>
        ))}
      </div>

      {/* ── MANUAL POSTING ── */}
      {activeTab === 'manual' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20 }}>
          <div>
            {/* Posting type selector */}
            <div className="section-title" style={{ marginBottom: 12 }}>1. Select Posting Type</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 10, marginBottom: 24 }}>
              {POSTING_TYPES.filter(pt => pt.code !== 'OFFLINE_FILE').map(pt => (
                <div key={pt.code} onClick={() => setPostingType(pt)}
                  style={{ padding: '12px 14px', border: `2px solid ${postingType?.code === pt.code ? pt.color : 'var(--border-subtle)'}`, borderRadius: 'var(--radius-lg)', cursor: 'pointer', background: postingType?.code === pt.code ? pt.color + '12' : 'var(--bg-card)', transition: 'all 0.15s' }}>
                  <div style={{ fontSize: 22, marginBottom: 6 }}>{pt.icon}</div>
                  <div style={{ fontWeight: 700, fontSize: 12, color: postingType?.code === pt.code ? pt.color : 'var(--text-primary)', marginBottom: 3 }}>{pt.label}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.4 }}>{pt.desc}</div>
                </div>
              ))}
            </div>

            {postingType && (
              <>
                <div className="section-title" style={{ marginBottom: 12 }}>2. Posting Details</div>
                <div className="card-elevated" style={{ padding: 24 }}>
                  <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="form-grid">
                      <div className="form-field">
                        <label className="form-label">Card <span className="required">*</span></label>
                        <div className="select-wrapper">
                          <select className="form-select" {...register('cardId', { required: 'Required' })}>
                            <option value="">Select card...</option>
                            {mockCards.map(c => <option key={c.id} value={c.id}>{c.id} — {c.customerName} ({c.cardNumber})</option>)}
                          </select>
                        </div>
                        {errors.cardId && <span className="form-error">{errors.cardId.message}</span>}
                      </div>
                      <div className="form-field">
                        <label className="form-label">Amount (EGP) <span className="required">*</span></label>
                        <input type="number" className={`form-input ${errors.amount ? 'error' : ''}`}
                          placeholder="0.00" step="0.01"
                          {...register('amount', { required: 'Required', min: { value: 1, message: 'Min ₤1' }, max: { value: 500000, message: 'Max ₤500,000' } })} />
                        {errors.amount && <span className="form-error">{errors.amount.message}</span>}
                        {!errors.amount && <span className="form-hint">Amounts {'>'} ₤10,000 require dual Maker/Checker approval</span>}
                      </div>
                      <div className="form-field">
                        <label className="form-label">Reason Code <span className="required">*</span></label>
                        <div className="select-wrapper">
                          <select className="form-select" {...register('reasonCode', { required: true })}>
                            <option value="">Select reason...</option>
                            {REASON_CODES.map(r => <option key={r} value={r}>{r}</option>)}
                          </select>
                        </div>
                      </div>
                      <div className="form-field">
                        <label className="form-label">Value Date</label>
                        <input type="date" className="form-input" defaultValue="2026-03-25" {...register('valueDate')} />
                        <span className="form-hint">Defaults to today; back-dating requires ADMIN role</span>
                      </div>
                      <div className="form-field form-full">
                        <label className="form-label">Reference / Notes</label>
                        <textarea className="form-textarea" rows={2} placeholder="Enter reference number, ticket ID, or additional notes..." {...register('notes')} />
                      </div>
                    </div>

                    {/* Confirmation banner */}
                    <div style={{ background: 'rgba(200,150,44,0.08)', border: '1px solid rgba(200,150,44,0.2)', borderRadius: 'var(--radius-md)', padding: '10px 14px', marginTop: 14, marginBottom: 20 }}>
                      <div style={{ fontSize: 12, color: 'var(--gold-300)', fontWeight: 700, marginBottom: 3 }}>⚠️ Maker/Checker Workflow</div>
                      <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>
                        This posting will enter a Pending queue. A Checker must approve before it takes effect on the account. All postings are permanently recorded in the audit trail.
                      </div>
                    </div>
                    <div className="flex justify-between">
                      <button type="button" className="btn btn-secondary" onClick={() => { reset(); setPostingType(null) }}>Cancel</button>
                      <button type="submit" className={`btn ${postingType.code === 'MANUAL_CREDIT' || postingType.code === 'FEE_WAIVER' ? 'btn-success' : 'btn-danger'}`}>
                        Submit {postingType.label} for Approval
                      </button>
                    </div>
                  </form>
                </div>
              </>
            )}
          </div>

          {/* Account Preview Panel */}
          <div>
            <div className="card" style={{ marginBottom: 14 }}>
              <div className="section-title">🏦 Account Snapshot</div>
              {linkedAccount ? (
                []
                  .concat([
                    ['Account', linkedAccount.accountNumber],
                    ['Customer', linkedAccount.customerName],
                    ['Type', linkedAccount.type],
                    ['Credit Limit', `₤${linkedAccount.creditLimit.toLocaleString()}`],
                    ['Used Balance', `₤${linkedAccount.usedBalance.toLocaleString()}`],
                    ['Available', `₤${(linkedAccount.creditLimit - linkedAccount.usedBalance).toLocaleString()}`],
                    ['Status', linkedAccount.status],
                  ])
                  .map(([label, value]) => (
                    <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--border-subtle)', fontSize: 12 }}>
                      <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
                      <span style={{ fontWeight: 700 }}>{value}</span>
                    </div>
                  ))
              ) : (
                <div style={{ color: 'var(--text-muted)', fontSize: 12, textAlign: 'center', padding: '20px 0' }}>Select a card to preview account</div>
              )}
            </div>
            <div className="card">
              <div className="section-title">📋 Posting Rules</div>
              {[
                ['Min amount', '₤1'],
                ['Max GUI posting', '₤500,000'],
                ['M/C threshold', '> ₤10,000'],
                ['Back-date', 'ADMIN role only'],
                ['Audit', 'All postings logged'],
                ['Reversal', 'Within 24h by ADMIN'],
              ].map(([label, value]) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 0', fontSize: 12, borderBottom: '1px solid var(--border-subtle)' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
                  <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── FILE UPLOAD ── */}
      {activeTab === 'upload' && (
        <div style={{ maxWidth: 800 }}>
          <div className="card" style={{ marginBottom: 20 }}>
            <div className="section-title">📂 Offline Batch File Upload</div>
            <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 16, lineHeight: 1.6 }}>
              Upload a CSV or Base II-format file for bulk debit/credit posting. Each record is validated before entering the Maker/Checker queue. Supported formats: <strong>.csv</strong>, <strong>.txt</strong>, <strong>.dat</strong>
            </p>

            {/* Drop zone */}
            <div
              onDragOver={e => { e.preventDefault(); setDragOver(true) }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleFileDrop}
              onClick={() => fileInputRef.current?.click()}
              style={{ border: `2px dashed ${dragOver ? 'var(--primary-300)' : 'var(--border-default)'}`, borderRadius: 'var(--radius-lg)', padding: '40px 20px', textAlign: 'center', cursor: 'pointer', background: dragOver ? 'rgba(53,99,212,0.05)' : 'var(--bg-base)', transition: 'all 0.2s', marginBottom: 16 }}>
              <input ref={fileInputRef} type="file" accept=".csv,.txt,.dat" style={{ display: 'none' }} onChange={handleFileDrop} />
              <div style={{ fontSize: 36, marginBottom: 8 }}>📂</div>
              <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>Drop batch file here or click to browse</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>CSV / TXT / DAT · Max 10,000 records</div>
            </div>

            {/* CSV format spec */}
            <div style={{ background: 'var(--bg-base)', borderRadius: 'var(--radius-md)', padding: '10px 14px' }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 6 }}>Expected CSV Format</div>
              <pre style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: '#4ade80', margin: 0, lineHeight: 1.6 }}>
{`CARD_ID,TXN_TYPE,AMOUNT,CCY,REASON_CODE,REFERENCE,VALUE_DATE
CARD-001,D,1200.00,EGP,FEE_CHARGE,REF-001,2026-03-25
CARD-002,C,500.00,EGP,FEE_WAIVER,REF-002,2026-03-25`}
              </pre>
            </div>
          </div>

          {/* Preview parsed records */}
          {uploadLines.length > 0 && !uploaded && (
            <div className="table-container">
              <div className="table-toolbar">
                <span className="table-title">📋 Parsed Records — {uploadedFile?.name}</span>
                <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{uploadLines.length} records · All validated ✓</span>
              </div>
              <div className="table-scroll">
                <table>
                  <thead>
                    <tr>
                      <th>Reference</th>
                      <th>Card ID</th>
                      <th>Type</th>
                      <th>Amount (EGP)</th>
                      <th>Reason</th>
                      <th>Validation</th>
                    </tr>
                  </thead>
                  <tbody>
                    {uploadLines.map(row => (
                      <tr key={row.ref}>
                        <td><span className="font-mono text-xs" style={{ color: 'var(--primary-200)' }}>{row.ref}</span></td>
                        <td style={{ fontFamily: 'JetBrains Mono', fontSize: 12 }}>{row.card}</td>
                        <td><span style={{ background: row.type === 'D' ? 'rgba(220,38,38,0.15)' : 'rgba(21,128,61,0.15)', color: row.type === 'D' ? '#f87171' : '#4ade80', padding: '2px 8px', borderRadius: 'var(--radius-full)', fontSize: 11, fontWeight: 700 }}>{row.type === 'D' ? '➖ Debit' : '➕ Credit'}</span></td>
                        <td style={{ fontWeight: 700, color: row.type === 'D' ? '#f87171' : '#4ade80' }}>₤{row.amount.toLocaleString()}</td>
                        <td style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{row.reason}</td>
                        <td><span style={{ color: '#4ade80', fontWeight: 700 }}>✓ Valid</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div style={{ padding: '12px 16px', display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border-subtle)' }}>
                <button className="btn btn-secondary" onClick={() => { setUploadedFile(null); setUploadLines([]) }}>Discard</button>
                <button className="btn btn-primary" onClick={handleConfirmUpload}>Submit All for Checker Approval →</button>
              </div>
            </div>
          )}
          {uploaded && (
            <div style={{ background: 'rgba(21,128,61,0.1)', border: '1px solid rgba(21,128,61,0.3)', borderRadius: 'var(--radius-lg)', padding: '20px 24px', textAlign: 'center' }}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>✅</div>
              <div style={{ fontWeight: 700, fontSize: 16, color: '#4ade80', marginBottom: 4 }}>{uploadLines.length} records submitted to Maker/Checker queue</div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 14 }}>A Checker must approve each record before posting takes effect.</div>
              <button className="btn btn-secondary" onClick={() => { setUploaded(false); setUploadedFile(null); setUploadLines([]) }}>Upload Another File</button>
            </div>
          )}
        </div>
      )}

      {/* ── HISTORY ── */}
      {activeTab === 'history' && (
        <div className="table-container">
          <div className="table-toolbar">
            <span className="table-title">Recent Manual & Batch Postings</span>
          </div>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>TXN ID</th>
                  <th>Date</th>
                  <th>Card</th>
                  <th>Type</th>
                  <th>Description</th>
                  <th>Amount</th>
                  <th>D/C</th>
                  <th>Channel</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {mockTransactions.map(tx => (
                  <tr key={tx.id}>
                    <td><span className="font-mono text-xs" style={{ color: 'var(--primary-200)' }}>{tx.id}</span></td>
                    <td style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{tx.date}</td>
                    <td style={{ fontFamily: 'JetBrains Mono', fontSize: 11 }}>{tx.cardId}</td>
                    <td>
                      <span style={{ background: 'var(--bg-base)', border: '1px solid var(--border-default)', padding: '1px 6px', borderRadius: 'var(--radius-sm)', fontSize: 10, fontWeight: 600, color: 'var(--text-secondary)' }}>
                        {tx.type.replace(/_/g,' ')}
                      </span>
                    </td>
                    <td style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{tx.label}</td>
                    <td style={{ fontWeight: 700, fontSize: 13 }}>₤{tx.amount.toLocaleString()}</td>
                    <td>
                      <span style={{ fontWeight: 800, fontSize: 14, color: tx.debitCredit === 'D' ? '#f87171' : tx.debitCredit === 'C' ? '#4ade80' : 'var(--text-muted)' }}>
                        {tx.debitCredit === 'D' ? '−' : tx.debitCredit === 'C' ? '+' : '='}
                      </span>
                    </td>
                    <td style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{tx.channel}</td>
                    <td>
                      <span className={`badge ${tx.status === 'POSTED' ? 'badge-active' : tx.status === 'AUTHORISED' ? 'badge-primary' : 'badge-inactive'}`}>
                        {tx.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
