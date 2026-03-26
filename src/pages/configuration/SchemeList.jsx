import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { mockSchemes } from '../../data/schemeData'

export default function SchemeList() {
  const navigate = useNavigate()
  const [showForm, setShowForm] = useState(false)

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Card Schemes</h1>
          <p className="page-subtitle">Top-level payment network configuration · {mockSchemes.length} schemes registered</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(true)}>
          <PlusIcon /> New Scheme
        </button>
      </div>

      {/* Hierarchy breadcrumb */}
      <HierarchyBreadcrumb active={0} />

      {/* Scheme cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 20, marginBottom: 32 }}>
        {mockSchemes.map(s => (
          <SchemeCard key={s.id} scheme={s} onManage={() => navigate(`/configuration/categories?scheme=${s.id}`)} />
        ))}
      </div>

      {/* Spec Table */}
      <div className="table-container">
        <div className="table-toolbar">
          <span className="table-title">Scheme Configuration Parameters</span>
        </div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Scheme</th>
                <th>Code</th>
                <th>BIN Prefix(es)</th>
                <th>PAN Length</th>
                <th>Network</th>
                <th>Interchange %</th>
                <th>Intl Fee %</th>
                <th>Settlement CCY</th>
                <th>Categories</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {mockSchemes.map(s => (
                <tr key={s.id}>
                  <td>
                    <div className="flex items-center gap-2">
                      <span style={{ fontSize: 20 }}>{s.logo}</span>
                      <span style={{ fontWeight: 600 }}>{s.name}</span>
                    </div>
                  </td>
                  <td><span className="font-mono text-xs" style={{ color: 'var(--primary-200)' }}>{s.code}</span></td>
                  <td><span className="font-mono text-xs">{s.binPrefix.join(', ')}</span></td>
                  <td style={{ textAlign: 'center' }}>{s.panLength}</td>
                  <td style={{ color: 'var(--text-secondary)' }}>{s.processingNetwork}</td>
                  <td><span style={{ color: 'var(--gold-300)', fontWeight: 700 }}>{s.interchangeFee}%</span></td>
                  <td><span style={{ color: 'var(--primary-200)', fontWeight: 700 }}>{s.internationalFee}%</span></td>
                  <td><span className="font-mono text-xs">{s.settlementCurrency}</span></td>
                  <td style={{ textAlign: 'center' }}>
                    <span style={{ background: 'rgba(53,99,212,0.15)', color: 'var(--primary-200)', padding: '2px 8px', borderRadius: 'var(--radius-full)', fontSize: 11, fontWeight: 700 }}>
                      {s.categories.length}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${s.status === 'active' ? 'badge-active' : 'badge-inactive'}`}>
                      {s.status.charAt(0).toUpperCase() + s.status.slice(1)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showForm && <SchemeFormModal onClose={() => setShowForm(false)} />}
    </div>
  )
}

function SchemeCard({ scheme: s, onManage }) {
  return (
    <div className="card" style={{ borderTop: `3px solid ${s.color}`, position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: 12, right: 16 }}>
        <span className={`badge ${s.status === 'active' ? 'badge-active' : 'badge-inactive'}`}>
          {s.status}
        </span>
      </div>
      <div className="flex items-center gap-3" style={{ marginBottom: 14 }}>
        <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-md)', background: s.color + '22', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>
          {s.logo}
        </div>
        <div>
          <div style={{ fontWeight: 700, fontSize: 16 }}>{s.name}</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{s.processingNetwork} · {s.panLength}-digit PAN</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 16px', marginBottom: 14 }}>
        {[
          { label: 'BIN Prefix', value: s.binPrefix.join(', ') },
          { label: 'Settlement', value: s.settlementCurrency },
          { label: 'Interchange', value: `${s.interchangeFee}%` },
          { label: "Int'l Fee", value: `${s.internationalFee}%` },
          { label: 'Categories', value: s.categories.length },
        ].map(({ label, value }) => (
          <div key={label}>
            <div style={{ fontSize: 10, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', fontFamily: typeof value === 'number' ? undefined : 'JetBrains Mono, monospace' }}>{value}</div>
          </div>
        ))}
      </div>

      <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 14 }}>{s.description}</div>

      <button className="btn btn-secondary w-full" onClick={onManage} style={{ justifyContent: 'center' }}>
        Manage Categories →
      </button>
    </div>
  )
}

function SchemeFormModal({ onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <span className="modal-title">Register New Card Scheme</span>
          <button className="btn btn-ghost btn-icon btn-sm" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <div className="form-grid">
            {[
              { label: 'Scheme Code', placeholder: 'e.g. VISA' },
              { label: 'Scheme Name', placeholder: 'e.g. Visa International' },
              { label: 'Processing Network', placeholder: 'e.g. VisaNet' },
              { label: 'Settlement Currency', placeholder: 'USD' },
              { label: 'BIN Prefix(es)', placeholder: 'e.g. 4 (comma-separated)' },
              { label: 'PAN Length', placeholder: '16' },
              { label: 'Interchange Fee %', placeholder: '1.80' },
              { label: "Intl Fee %", placeholder: '2.75' },
            ].map(f => (
              <div className="form-field" key={f.label}>
                <label className="form-label">{f.label} <span className="required">*</span></label>
                <input className="form-input" placeholder={f.placeholder} />
              </div>
            ))}
            <div className="form-field form-full">
              <label className="form-label">Description</label>
              <textarea className="form-textarea" rows={2} placeholder="Brief description of this scheme..." />
            </div>
          </div>
          <div style={{ background: 'rgba(200,150,44,0.08)', border: '1px solid rgba(200,150,44,0.25)', borderRadius: 'var(--radius-md)', padding: '10px 14px', marginTop: 14 }}>
            <span style={{ fontSize: 12, color: 'var(--gold-300)' }}>⚠️ Maker/Checker: Scheme activation requires Checker approval.</span>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={onClose}>Submit for Approval</button>
        </div>
      </div>
    </div>
  )
}

export function HierarchyBreadcrumb({ active }) {
  const steps = [
    { label: 'Scheme', icon: '🌐', to: '/configuration/schemes' },
    { label: 'Category', icon: '🏷️', to: '/configuration/categories' },
    { label: 'Product', icon: '💳', to: '/configuration/products' },
    { label: 'BIN Ranges', icon: '🔢', to: '/configuration/bins' },
  ]
  return (
    <div className="flex items-center gap-0" style={{ marginBottom: 24, background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', padding: '4px', width: 'fit-content' }}>
      {steps.map((s, i) => (
        <span key={i} className="flex items-center">
          <span style={{
            padding: '6px 14px', borderRadius: 'var(--radius-md)', fontSize: 12, fontWeight: 700, cursor: 'pointer',
            background: active === i ? 'linear-gradient(135deg, var(--primary-400), var(--primary-300))' : 'transparent',
            color: active === i ? '#fff' : 'var(--text-secondary)',
            display: 'flex', alignItems: 'center', gap: 6, transition: 'all 0.15s',
          }}>
            {s.icon} {s.label}
          </span>
          {i < steps.length - 1 && <span style={{ color: 'var(--text-muted)', padding: '0 2px' }}>›</span>}
        </span>
      ))}
    </div>
  )
}

function PlusIcon() { return <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg> }
