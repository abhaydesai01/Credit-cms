import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { mockProducts, mockCategories } from '../../data/schemeData'
import { HierarchyBreadcrumb } from './SchemeList'

export default function ProductList() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const categoryFilter = searchParams.get('category') || 'all'
  const [selectedProduct, setSelectedProduct] = useState(null)

  const filtered = categoryFilter === 'all'
    ? mockProducts
    : mockProducts.filter(p => p.categoryId === categoryFilter)

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Card Products</h1>
          <p className="page-subtitle">Full product definition with limits, fees &amp; features · {filtered.length} products</p>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-secondary" onClick={() => navigate('/configuration/categories')}>← Categories</button>
          <button className="btn btn-primary"><PlusIcon /> New Product</button>
        </div>
      </div>

      <HierarchyBreadcrumb active={2} />

      {/* Product Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16, marginBottom: 24 }}>
        {filtered.map(p => (
          <ProductCard key={p.id} product={p} onSelect={() => setSelectedProduct(selectedProduct?.id === p.id ? null : p)} selected={selectedProduct?.id === p.id} />
        ))}
      </div>

      {/* Detail Panel */}
      {selectedProduct && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
          <LimitBoundaryPanel product={selectedProduct} />
          <FeaturePanel product={selectedProduct} />
        </div>
      )}

      {/* Matrix table */}
      <div className="table-container">
        <div className="table-toolbar">
          <span className="table-title">Product Configuration Matrix</span>
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Click a product card above to inspect limits</span>
        </div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Security</th>
                <th>Limit Min</th>
                <th>Limit Max</th>
                <th>Step</th>
                <th>Supp Max %</th>
                <th>Interest PA</th>
                <th>Annual Fee</th>
                <th>Validity</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id} onClick={() => setSelectedProduct(selectedProduct?.id === p.id ? null : p)}
                  style={{ cursor: 'pointer', background: selectedProduct?.id === p.id ? 'rgba(53,99,212,0.06)' : undefined }}>
                  <td>
                    <div style={{ fontWeight: 700 }}>{p.name}</div>
                    <div style={{ fontSize: 10, color: 'var(--text-muted)', fontFamily: 'JetBrains Mono' }}>{p.code}</div>
                  </td>
                  <td style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{p.categoryName}</td>
                  <td><SecurityBadge model={p.securityModel} /></td>
                  <td>{p.limitMin.toLocaleString()}</td>
                  <td style={{ fontWeight: 700 }}>{p.limitMax.toLocaleString()}</td>
                  <td style={{ color: 'var(--text-secondary)' }}>{p.limitStep.toLocaleString()}</td>
                  <td>
                    <span style={{ background: 'rgba(200,150,44,0.15)', color: 'var(--gold-300)', padding: '2px 7px', borderRadius: 'var(--radius-full)', fontSize: 11, fontWeight: 700 }}>
                      ≤{p.suppLimitMaxPct}%
                    </span>
                  </td>
                  <td style={{ color: '#f87171', fontWeight: 700 }}>{p.interestRatePA}%</td>
                  <td>₤{p.annualFee.toLocaleString()}</td>
                  <td>{p.validityMonths}m</td>
                  <td><span className={`badge ${p.status === 'active' ? 'badge-active' : 'badge-inactive'}`}>{p.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function ProductCard({ product: p, onSelect, selected }) {
  const designMap = {
    classic: 'linear-gradient(135deg, #1a2a4a, #2d4a7a)',
    gold: 'linear-gradient(135deg, #3d2800, #8a5e12, #c8921a)',
    platinum: 'linear-gradient(135deg, #12121e, #22223a, #3a3a6a)',
  }
  return (
    <div onClick={onSelect} style={{
      background: 'var(--bg-card)', border: `2px solid ${selected ? 'var(--primary-400)' : 'var(--border-subtle)'}`,
      borderRadius: 'var(--radius-lg)', overflow: 'hidden', cursor: 'pointer',
      boxShadow: selected ? 'var(--shadow-glow)' : undefined, transition: 'all 0.2s',
    }}>
      <div style={{ background: designMap[p.cardDesign] || designMap.classic, padding: '16px 16px 12px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -20, right: -20, width: 80, height: 80, borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
          <div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.55)', fontWeight: 600, marginBottom: 2 }}>{p.schemeName} · {p.categoryName}</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>{p.name}</div>
          </div>
          <SecurityBadge model={p.securityModel} small />
        </div>
        <div style={{ fontFamily: 'JetBrains Mono, monospace', color: 'rgba(255,255,255,0.4)', fontSize: 11, letterSpacing: '0.18em' }}>
          •••• •••• •••• ••••
        </div>
      </div>
      <div style={{ padding: '12px 14px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px 0', marginBottom: 10 }}>
          {[
            { label: 'Limit Min', value: `₤${(p.limitMin/1000).toFixed(0)}K` },
            { label: 'Limit Max', value: `₤${(p.limitMax/1000).toFixed(0)}K` },
            { label: 'Interest', value: `${p.interestRatePA}%`, danger: true },
            { label: 'Annual Fee', value: `₤${p.annualFee}` },
            { label: 'Validity', value: `${p.validityMonths}mo` },
            { label: 'Supp ≤', value: `${p.suppLimitMaxPct}%` },
          ].map(({ label, value, danger }) => (
            <div key={label}>
              <div style={{ fontSize: 9, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: danger ? '#f87171' : 'var(--text-primary)' }}>{value}</div>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
          {[
            p.contactless && '📶 NFC', p.lounge && '✈️ Lounge', p.rewards && '⭐ Rewards',
            p.travelInsurance && '🛡️ Travel', p.virtualCard && '🌐 Virtual',
          ].filter(Boolean).map(f => (
            <span key={f} style={{ background: 'var(--bg-base)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-sm)', padding: '1px 5px', fontSize: 9, color: 'var(--text-secondary)' }}>{f}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

function LimitBoundaryPanel({ product: p }) {
  const [testLimit, setTestLimit] = useState(p.limitDefault)
  const [suppLimit, setSuppLimit] = useState(Math.floor(p.limitDefault * 0.4))
  const isValidLimit = testLimit >= p.limitMin && testLimit <= p.limitMax && testLimit % p.limitStep === 0
  const maxSuppAllowed = Math.floor(testLimit * p.suppLimitMaxPct / 100)
  const isValidSupp = suppLimit >= p.suppLimitMin && suppLimit <= Math.min(p.suppLimitMax, maxSuppAllowed)

  return (
    <div className="card">
      <div className="section-title">📐 Limit Boundary Configuration</div>
      <div style={{ background: 'var(--bg-base)', borderRadius: 'var(--radius-md)', padding: 14, marginBottom: 14 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {[
            ['Min Limit', `₤${p.limitMin.toLocaleString()}`],
            ['Max Limit', `₤${p.limitMax.toLocaleString()}`],
            ['Step', `₤${p.limitStep.toLocaleString()}`],
            ['Default', `₤${p.limitDefault.toLocaleString()}`],
            ['Supp Min', `₤${p.suppLimitMin.toLocaleString()}`],
            ['Supp Max %', `≤${p.suppLimitMaxPct}%`],
          ].map(([label, value]) => (
            <div key={label}>
              <div style={{ fontSize: 9, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 2 }}>{label}</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--primary-200)' }}>{value}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 8 }}>🧮 Live Limit Validator</div>
      <div className="form-field" style={{ marginBottom: 10 }}>
        <label className="form-label">Primary Card Limit (EGP)</label>
        <input type="number" className={`form-input ${testLimit && !isValidLimit ? 'error' : ''}`}
          value={testLimit} min={p.limitMin} max={p.limitMax} step={p.limitStep}
          onChange={e => { setTestLimit(Number(e.target.value)); setSuppLimit(Math.floor(Number(e.target.value) * 0.4)) }} />
        {testLimit && !isValidLimit && (
          <span className="form-error">
            {testLimit < p.limitMin ? `Below min: ₤${p.limitMin.toLocaleString()}` :
             testLimit > p.limitMax ? `Exceeds max: ₤${p.limitMax.toLocaleString()}` :
             `Must be multiple of ₤${p.limitStep.toLocaleString()}`}
          </span>
        )}
        {isValidLimit && <span style={{ fontSize: 11, color: '#4ade80', fontWeight: 600 }}>✓ Valid primary limit</span>}
      </div>
      <div className="form-field" style={{ marginBottom: 12 }}>
        <label className="form-label">Supplementary Card Limit (EGP)</label>
        <input type="number" className={`form-input ${suppLimit && !isValidSupp ? 'error' : ''}`}
          value={suppLimit} min={p.suppLimitMin} max={maxSuppAllowed} step={p.limitStep}
          onChange={e => setSuppLimit(Number(e.target.value))} />
        {suppLimit && !isValidSupp && (
          <span className="form-error">
            {suppLimit < p.suppLimitMin ? `Below supp min: ₤${p.suppLimitMin.toLocaleString()}` :
             `Exceeds ${p.suppLimitMaxPct}% of primary: ₤${maxSuppAllowed.toLocaleString()}`}
          </span>
        )}
        {isValidSupp && <span style={{ fontSize: 11, color: '#4ade80', fontWeight: 600 }}>✓ Valid supplementary limit</span>}
        <span className="form-hint">Max allowed: ₤{maxSuppAllowed.toLocaleString()}</span>
      </div>
      <div style={{ background: 'rgba(53,99,212,0.06)', border: '1px solid rgba(53,99,212,0.15)', borderRadius: 'var(--radius-md)', padding: '10px 12px' }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--primary-200)', marginBottom: 5 }}>📋 Upgrade / Downgrade Rules</div>
        {[
          'Upgrade: new limit ≤ product max, must be a valid step multiple',
          'Downgrade: new limit ≥ product min AND ≥ total outstanding balance',
          `Supp cards auto-reduced proportionally if primary downgraded`,
          'All changes require Checker approval + 24-hour activation hold',
        ].map(r => <div key={r} style={{ fontSize: 11, color: 'var(--text-secondary)', marginBottom: 3 }}>• {r}</div>)}
      </div>
    </div>
  )
}

function FeaturePanel({ product: p }) {
  const features = [
    { key: 'contactless', label: 'Contactless / NFC', icon: '📶' },
    { key: 'chipEnabled', label: 'EMV Chip', icon: '🔶' },
    { key: 'virtualCard', label: 'Virtual Card', icon: '🌐' },
    { key: 'lounge', label: 'Airport Lounge', icon: '✈️' },
    { key: 'rewards', label: 'Rewards Programme', icon: '⭐' },
    { key: 'travelInsurance', label: 'Travel Insurance', icon: '🛡️' },
    { key: 'purchaseProtection', label: 'Purchase Protection', icon: '🔐' },
  ]
  const fees = [
    ['Annual Fee', `₤${p.annualFee.toLocaleString()}`],
    ['Cash Advance Fee', `${p.cashAdvanceFee}%`],
    ['Late Payment Fee', `₤${p.latePaymentFee}`],
    ['Min Payment', `${p.minPaymentPct}% of balance`],
    ['Interest Rate (PA)', `${p.interestRatePA}%`, true],
    ['Grace Period', `${p.gracePeriorDays} days`],
    ['Card Validity', `${p.validityMonths} months`],
  ]
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="card">
        <div className="section-title">🎛️ Features</div>
        {features.map(f => (
          <div key={f.key} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 0', borderBottom: '1px solid var(--border-subtle)' }}>
            <span>{f.icon}</span>
            <span style={{ fontSize: 13, flex: 1 }}>{f.label}</span>
            <span style={{ background: p[f.key] ? 'rgba(21,128,61,0.15)' : 'rgba(100,116,139,0.1)', color: p[f.key] ? '#4ade80' : 'var(--text-muted)', padding: '2px 8px', borderRadius: 'var(--radius-full)', fontSize: 11, fontWeight: 700 }}>
              {p[f.key] ? '✓ On' : '✕ Off'}
            </span>
          </div>
        ))}
      </div>
      <div className="card">
        <div className="section-title">💰 Fee Structure</div>
        {fees.map(([label, value, danger]) => (
          <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--border-subtle)', fontSize: 13 }}>
            <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
            <span style={{ fontWeight: 700, color: danger ? '#f87171' : 'var(--text-primary)' }}>{value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function SecurityBadge({ model, small }) {
  return (
    <span style={{
      background: model === 'Secure' ? 'rgba(21,128,61,0.15)' : 'rgba(200,150,44,0.15)',
      color: model === 'Secure' ? '#4ade80' : 'var(--gold-300)',
      padding: small ? '1px 6px' : '2px 8px', borderRadius: 'var(--radius-full)', fontSize: small ? 10 : 11, fontWeight: 700,
    }}>
      {model === 'Secure' ? '🔒' : '🔓'} {model}
    </span>
  )
}

function PlusIcon() { return <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg> }
