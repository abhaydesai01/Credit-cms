import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { mockCategories, mockSchemes } from '../../data/schemeData'
import { HierarchyBreadcrumb } from './SchemeList'

export default function CategoryList() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const schemeFilter = searchParams.get('scheme') || 'all'
  const [showForm, setShowForm] = useState(false)
  const [expandedId, setExpandedId] = useState(null)

  const filtered = schemeFilter === 'all'
    ? mockCategories
    : mockCategories.filter(c => c.schemeId === schemeFilter)

  const activeScheme = schemeFilter !== 'all' ? mockSchemes.find(s => s.id === schemeFilter) : null

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Card Categories</h1>
          <p className="page-subtitle">
            {activeScheme ? `${activeScheme.name} · ` : ''}
            Tier-based product segmentation · {filtered.length} categories
          </p>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-secondary" onClick={() => navigate('/configuration/schemes')}>← Schemes</button>
          <button className="btn btn-primary" onClick={() => setShowForm(true)}><PlusIcon /> New Category</button>
        </div>
      </div>

      <HierarchyBreadcrumb active={1} />

      {/* Scheme filter pills */}
      <div className="flex gap-2" style={{ marginBottom: 20 }}>
        {[{ id: 'all', name: 'All Schemes', logo: '🌐' }, ...mockSchemes].map(s => (
          <button key={s.id} onClick={() => navigate(`/configuration/categories${s.id !== 'all' ? `?scheme=${s.id}` : ''}`)}
            className={`btn btn-sm ${schemeFilter === s.id || (schemeFilter === 'all' && s.id === 'all') ? 'btn-primary' : 'btn-secondary'}`}>
            {s.logo} {s.name}
          </button>
        ))}
      </div>

      {/* Tier grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16, marginBottom: 28 }}>
        {filtered.map(cat => (
          <CategoryCard key={cat.id} cat={cat}
            expanded={expandedId === cat.id}
            onToggle={() => setExpandedId(expandedId === cat.id ? null : cat.id)}
            onProducts={() => navigate(`/configuration/products?category=${cat.id}`)}
          />
        ))}
      </div>

      {/* Detail table */}
      <div className="table-container">
        <div className="table-toolbar">
          <span className="table-title">Category Configuration Matrix</span>
        </div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Category</th>
                <th>Scheme</th>
                <th>Tier</th>
                <th>Security Model</th>
                <th>Target Segment</th>
                <th>Annual Fee (EGP)</th>
                <th>Min Age</th>
                <th>Min Income (EGP)</th>
                <th>Products</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(c => (
                <tr key={c.id}>
                  <td>
                    <div style={{ fontWeight: 600 }}>{c.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'JetBrains Mono' }}>{c.code}</div>
                  </td>
                  <td>
                    <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)' }}>
                      {mockSchemes.find(s => s.id === c.schemeId)?.logo} {c.schemeName}
                    </span>
                  </td>
                  <td>
                    <TierBadge tier={c.tier} />
                  </td>
                  <td>
                    <SecurityBadge model={c.securityModel} />
                  </td>
                  <td style={{ color: 'var(--text-secondary)' }}>{c.targetSegment}</td>
                  <td style={{ fontWeight: 700 }}>{c.annualFee.toLocaleString()}</td>
                  <td style={{ textAlign: 'center' }}>{c.minAgeYears}+</td>
                  <td style={{ fontWeight: 600 }}>{c.minIncomeEGP.toLocaleString()}</td>
                  <td style={{ textAlign: 'center' }}>
                    <span style={{ background: 'rgba(53,99,212,0.15)', color: 'var(--primary-200)', padding: '2px 8px', borderRadius: 'var(--radius-full)', fontSize: 11, fontWeight: 700 }}>
                      {c.products.length}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${c.status === 'active' ? 'badge-active' : 'badge-inactive'}`}>
                      {c.status.charAt(0).toUpperCase() + c.status.slice(1)}
                    </span>
                  </td>
                  <td>
                    <div className="flex gap-2">
                      <button className="btn btn-ghost btn-sm" onClick={() => navigate(`/configuration/products?category=${c.id}`)}>Products →</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showForm && <CategoryFormModal onClose={() => setShowForm(false)} />}
    </div>
  )
}

function CategoryCard({ cat, expanded, onToggle, onProducts }) {
  const tierColors = { 1: '#64748b', 2: '#d4a820', 3: '#3563d4', 4: '#7c3aed' }
  return (
    <div className="card" style={{ borderLeft: `4px solid ${tierColors[cat.tier] || '#64748b'}`, cursor: 'pointer' }} onClick={onToggle}>
      <div className="flex justify-between items-center" style={{ marginBottom: 10 }}>
        <div>
          <div style={{ fontWeight: 700, fontSize: 14 }}>{cat.name}</div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{cat.schemeName} · Tier {cat.tier}</div>
        </div>
        <SecurityBadge model={cat.securityModel} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px 12px', fontSize: 12 }}>
        <Stat label="Annual Fee" value={`₤${cat.annualFee}`} />
        <Stat label="Segment" value={cat.targetSegment} />
        <Stat label="Min Income" value={`₤${cat.minIncomeEGP.toLocaleString()}`} />
        <Stat label="Min Age" value={`${cat.minAgeYears}+`} />
      </div>
      {expanded && (
        <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--border-subtle)' }}>
          <button className="btn btn-primary w-full btn-sm" style={{ justifyContent: 'center' }} onClick={e => { e.stopPropagation(); onProducts() }}>
            View {cat.products.length} Product(s) →
          </button>
        </div>
      )}
    </div>
  )
}

function Stat({ label, value }) {
  return (
    <div>
      <div style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</div>
      <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{value}</div>
    </div>
  )
}

function TierBadge({ tier }) {
  const map = {
    1: { label: 'Classic', color: '#64748b' },
    2: { label: 'Gold', color: '#d4a820' },
    3: { label: 'Platinum', color: '#3563d4' },
    4: { label: 'World', color: '#7c3aed' },
  }
  const t = map[tier] || map[1]
  return (
    <span style={{ background: t.color + '22', color: t.color, padding: '2px 8px', borderRadius: 'var(--radius-full)', fontSize: 11, fontWeight: 700 }}>
      Tier {tier} · {t.label}
    </span>
  )
}

function SecurityBadge({ model }) {
  return (
    <span style={{
      background: model === 'Secure' ? 'rgba(21,128,61,0.15)' : 'rgba(200,150,44,0.15)',
      color: model === 'Secure' ? '#4ade80' : 'var(--gold-300)',
      padding: '2px 8px', borderRadius: 'var(--radius-full)', fontSize: 11, fontWeight: 700
    }}>
      {model === 'Secure' ? '🔒 Secure' : '🔓 Unsecure'}
    </span>
  )
}

function CategoryFormModal({ onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <span className="modal-title">New Card Category</span>
          <button className="btn btn-ghost btn-icon btn-sm" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <div className="form-grid">
            <div className="form-field">
              <label className="form-label">Parent Scheme <span className="required">*</span></label>
              <div className="select-wrapper">
                <select className="form-select">
                  {mockSchemes.map(s => <option key={s.id} value={s.id}>{s.logo} {s.name}</option>)}
                </select>
              </div>
            </div>
            <div className="form-field">
              <label className="form-label">Category Code <span className="required">*</span></label>
              <input className="form-input" placeholder="e.g. VISA_PLT" />
            </div>
            <div className="form-field">
              <label className="form-label">Category Name <span className="required">*</span></label>
              <input className="form-input" placeholder="e.g. Visa Platinum" />
            </div>
            <div className="form-field">
              <label className="form-label">Tier <span className="required">*</span></label>
              <div className="select-wrapper">
                <select className="form-select">
                  <option value="1">Tier 1 – Classic</option>
                  <option value="2">Tier 2 – Gold</option>
                  <option value="3">Tier 3 – Platinum</option>
                  <option value="4">Tier 4 – World/Elite</option>
                </select>
              </div>
            </div>
            <div className="form-field">
              <label className="form-label">Security Model <span className="required">*</span></label>
              <div className="select-wrapper">
                <select className="form-select">
                  <option>Secure</option>
                  <option>Unsecure</option>
                </select>
              </div>
            </div>
            <div className="form-field">
              <label className="form-label">Target Segment</label>
              <div className="select-wrapper">
                <select className="form-select">
                  <option>Retail</option>
                  <option>Affluent</option>
                  <option>High Net Worth</option>
                  <option>Premium</option>
                  <option>Business</option>
                </select>
              </div>
            </div>
            <div className="form-field">
              <label className="form-label">Annual Fee (EGP) <span className="required">*</span></label>
              <input type="number" className="form-input" placeholder="350" />
            </div>
            <div className="form-field">
              <label className="form-label">Min Age (Years) <span className="required">*</span></label>
              <input type="number" className="form-input" placeholder="21" min={18} max={70} />
            </div>
            <div className="form-field">
              <label className="form-label">Min Monthly Income (EGP) <span className="required">*</span></label>
              <input type="number" className="form-input" placeholder="8000" />
            </div>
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

function PlusIcon() { return <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg> }
