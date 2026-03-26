import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { feeCatalog } from '../../data/feeData'

export function FeeModuleNav({ active }) {
  const navigate = useNavigate()
  const items = [
    { key: 'config',      label: '⚙️ Fee Catalog',       href: '/fees/config'      },
    { key: 'commission',  label: '💹 Commission Engine',  href: '/fees/commission'  },
    { key: 'penalties',   label: '⚠️ Penalty Rules',     href: '/fees/penalties'   },
    { key: 'lifecycle',   label: '🔄 Fee Lifecycle',     href: '/fees/lifecycle'   },
  ]
  return (
    <div className="flex gap-1 mb-6" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', padding: 4, width: 'fit-content' }}>
      {items.map(item => (
        <button key={item.key} onClick={() => navigate(item.href)}
          style={{ padding: '7px 16px', borderRadius: 'var(--radius-md)', fontSize: 12, fontWeight: 700, cursor: 'pointer', border: 'none', transition: 'all 0.15s', background: active === item.key ? 'linear-gradient(135deg, var(--gold-400), var(--gold-300))' : 'transparent', color: active === item.key ? '#0f1629' : 'var(--text-secondary)' }}>
          {item.label}
        </button>
      ))}
    </div>
  )
}

const CATEGORY_COLORS = { Membership: '#3563d4', Transaction: '#d97706', Penalty: '#dc2626', Service: '#7c3aed' }

export default function FeeConfiguration() {
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')
  const [selectedFee, setSelectedFee] = useState(null)

  const categories = ['all', ...new Set(feeCatalog.map(f => f.category))]
  const filtered = feeCatalog.filter(f => {
    const matchCat = categoryFilter === 'all' || f.category === categoryFilter
    const matchType = typeFilter === 'all' || f.type === typeFilter
    return matchCat && matchType
  })

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Fees & Commissions Engine</h1>
          <p className="page-subtitle">Complete fee catalog · Frequency-based and event-based triggers · {feeCatalog.length} fee types configured</p>
        </div>
        <button className="btn btn-primary">+ New Fee Type</button>
      </div>

      <FeeModuleNav active="config" />

      {/* KPI summary row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 20 }}>
        {[
          { label: 'Total Fee Types', value: feeCatalog.length, icon: '⚙️', color: '#3563d4' },
          { label: 'Frequency-Based', value: feeCatalog.filter(f => f.type === 'Frequency').length, icon: '📅', color: '#7c3aed' },
          { label: 'Event-Based', value: feeCatalog.filter(f => f.type === 'Event').length, icon: '⚡', color: '#d97706' },
          { label: 'Waiver Eligible', value: feeCatalog.filter(f => f.waiverEligible).length, icon: '🎁', color: '#16a34a' },
        ].map(kpi => (
          <div key={kpi.label} className="card" style={{ borderLeft: `4px solid ${kpi.color}` }}>
            <div className="flex items-center gap-3">
              <span style={{ fontSize: 24 }}>{kpi.icon}</span>
              <div>
                <div style={{ fontSize: 22, fontWeight: 800, color: kpi.color }}>{kpi.value}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{kpi.label}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex gap-3 mb-5" style={{ flexWrap: 'wrap', alignItems: 'center' }}>
        {/* Category filter */}
        <div style={{ display: 'flex', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
          {categories.map(cat => (
            <button key={cat} onClick={() => setCategoryFilter(cat)}
              style={{ padding: '7px 12px', fontSize: 11, fontWeight: 700, cursor: 'pointer', border: 'none', transition: 'all 0.15s',
                background: categoryFilter === cat ? (CATEGORY_COLORS[cat] || 'var(--primary-400)') : 'var(--bg-base)',
                color: categoryFilter === cat ? '#fff' : 'var(--text-secondary)' }}>
              {cat === 'all' ? 'All Categories' : cat}
            </button>
          ))}
        </div>
        {/* Type filter */}
        <div style={{ display: 'flex', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
          {[['all','All'], ['Frequency','📅 Frequency'], ['Event','⚡ Event']].map(([val, label]) => (
            <button key={val} onClick={() => setTypeFilter(val)}
              style={{ padding: '7px 12px', fontSize: 11, fontWeight: 700, cursor: 'pointer', border: 'none', transition: 'all 0.15s', background: typeFilter === val ? 'var(--primary-400)' : 'var(--bg-base)', color: typeFilter === val ? '#fff' : 'var(--text-secondary)' }}>
              {label}
            </button>
          ))}
        </div>
        <span style={{ fontSize: 12, color: 'var(--text-muted)', marginLeft: 'auto' }}>{filtered.length} of {feeCatalog.length} fees</span>
      </div>

      {/* Fee cards grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 12, marginBottom: 24 }}>
        {filtered.map(fee => (
          <FeeCard key={fee.id} fee={fee} selected={selectedFee?.id === fee.id} onClick={() => setSelectedFee(selectedFee?.id === fee.id ? null : fee)} />
        ))}
      </div>

      {/* Fee detail panel */}
      {selectedFee && <FeeDetailPanel fee={selectedFee} onClose={() => setSelectedFee(null)} />}

      {/* Full catalog table */}
      <div className="table-container">
        <div className="table-toolbar">
          <span className="table-title">Fee Catalog Matrix</span>
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Click row to expand detail</span>
        </div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Fee Code</th>
                <th>Label</th>
                <th>Type</th>
                <th>Category</th>
                <th>Trigger</th>
                <th>Method</th>
                <th>Amount / Rate</th>
                <th>VAT</th>
                <th>Waivable</th>
                <th>Reversible</th>
                <th>GL Code</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(fee => (
                <tr key={fee.id} onClick={() => setSelectedFee(selectedFee?.id === fee.id ? null : fee)} style={{ cursor: 'pointer', background: selectedFee?.id === fee.id ? 'rgba(53,99,212,0.05)' : undefined }}>
                  <td><span style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: 'var(--primary-200)' }}>{fee.code}</span></td>
                  <td style={{ fontWeight: 600, fontSize: 12 }}>{fee.label}</td>
                  <td>
                    <span style={{ background: fee.type === 'Frequency' ? 'rgba(124,58,237,0.15)' : 'rgba(217,119,6,0.15)', color: fee.type === 'Frequency' ? '#a78bfa' : 'var(--gold-300)', padding: '2px 7px', borderRadius: 'var(--radius-full)', fontSize: 10, fontWeight: 700 }}>
                      {fee.type === 'Frequency' ? '📅 ' : '⚡ '}{fee.type}
                    </span>
                  </td>
                  <td>
                    <span style={{ background: (CATEGORY_COLORS[fee.category] || '#64748b') + '22', color: CATEGORY_COLORS[fee.category] || '#64748b', padding: '2px 7px', borderRadius: 'var(--radius-full)', fontSize: 10, fontWeight: 700 }}>{fee.category}</span>
                  </td>
                  <td style={{ fontSize: 11, color: 'var(--text-secondary)', maxWidth: 160, whiteSpace: 'normal', lineHeight: 1.3 }}>{fee.triggerEvent || fee.frequency}</td>
                  <td>
                    <span style={{ background: 'var(--bg-base)', border: '1px solid var(--border-default)', padding: '1px 6px', borderRadius: 'var(--radius-sm)', fontSize: 10, fontWeight: 600, color: 'var(--text-secondary)' }}>{fee.calcMethod}</span>
                  </td>
                  <td style={{ fontWeight: 700, fontFamily: 'JetBrains Mono', fontSize: 13, color: 'var(--gold-300)' }}>
                    {fee.currency === '%' ? `${fee.defaultAmount}%` : fee.defaultAmount ? `₤${fee.defaultAmount}` : 'Per Product'}
                  </td>
                  <td style={{ textAlign: 'center', fontSize: 12, fontWeight: 700, color: fee.vatApplicable ? '#f87171' : 'var(--text-muted)' }}>{fee.vatApplicable ? `${fee.vatRate}%` : '—'}</td>
                  <td style={{ textAlign: 'center', fontSize: 13, fontWeight: 700, color: fee.waiverEligible ? '#4ade80' : 'var(--text-muted)' }}>{fee.waiverEligible ? '✓' : '—'}</td>
                  <td style={{ textAlign: 'center', fontSize: 13, fontWeight: 700, color: fee.reversible ? '#4ade80' : 'var(--text-muted)' }}>{fee.reversible ? '✓' : '—'}</td>
                  <td><span style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: 'var(--text-muted)' }}>{fee.glCode}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function FeeCard({ fee, selected, onClick }) {
  const catColor = CATEGORY_COLORS[fee.category] || '#64748b'
  return (
    <div onClick={onClick} className="card" style={{ borderLeft: `4px solid ${catColor}`, border: selected ? `2px solid var(--gold-300)` : `1px solid var(--border-subtle)`, borderLeft: `4px solid ${catColor}`, cursor: 'pointer', transition: 'all 0.2s', boxShadow: selected ? '0 0 0 2px rgba(200,150,44,0.3)' : undefined }}>
      <div className="flex justify-between items-start" style={{ marginBottom: 8 }}>
        <div>
          <div style={{ fontWeight: 700, fontSize: 13 }}>{fee.label}</div>
          <div style={{ fontFamily: 'JetBrains Mono', fontSize: 9, color: 'var(--text-muted)' }}>{fee.code}</div>
        </div>
        <span style={{ background: fee.type === 'Frequency' ? 'rgba(124,58,237,0.15)' : 'rgba(217,119,6,0.15)', color: fee.type === 'Frequency' ? '#a78bfa' : 'var(--gold-300)', padding: '2px 7px', borderRadius: 'var(--radius-full)', fontSize: 9, fontWeight: 700 }}>
          {fee.type === 'Frequency' ? '📅' : '⚡'} {fee.type}
        </span>
      </div>
      <div style={{ fontSize: 22, fontWeight: 800, color: catColor, fontFamily: 'JetBrains Mono', marginBottom: 6 }}>
        {fee.currency === '%' ? `${fee.defaultAmount}%` : fee.defaultAmount ? `₤${fee.defaultAmount}` : 'Per Product'}
      </div>
      <div style={{ fontSize: 11, color: 'var(--text-secondary)', lineHeight: 1.4, marginBottom: 8 }}>
        {fee.triggerCondition?.slice(0, 70)}{fee.triggerCondition?.length > 70 ? '…' : ''}
      </div>
      <div className="flex gap-2 flex-wrap">
        <span style={{ background: catColor + '18', color: catColor, padding: '1px 6px', borderRadius: 'var(--radius-sm)', fontSize: 9, fontWeight: 700 }}>{fee.category}</span>
        {fee.vatApplicable && <span style={{ background: 'rgba(220,38,38,0.12)', color: '#f87171', padding: '1px 6px', borderRadius: 'var(--radius-sm)', fontSize: 9, fontWeight: 700 }}>VAT {fee.vatRate}%</span>}
        {fee.waiverEligible && <span style={{ background: 'rgba(21,128,61,0.12)', color: '#4ade80', padding: '1px 6px', borderRadius: 'var(--radius-sm)', fontSize: 9, fontWeight: 700 }}>Waivable</span>}
        {fee.reversible && <span style={{ background: 'rgba(53,99,212,0.12)', color: 'var(--primary-200)', padding: '1px 6px', borderRadius: 'var(--radius-sm)', fontSize: 9, fontWeight: 700 }}>Reversible</span>}
      </div>
    </div>
  )
}

function FeeDetailPanel({ fee, onClose }) {
  return (
    <div className="card" style={{ marginBottom: 24, borderLeft: `4px solid ${CATEGORY_COLORS[fee.category] || '#64748b'}` }}>
      <div className="flex justify-between items-start" style={{ marginBottom: 14 }}>
        <div>
          <div style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 3 }}>{fee.id} · GL: {fee.glCode}</div>
          <div style={{ fontSize: 18, fontWeight: 700 }}>{fee.label}</div>
        </div>
        <button onClick={onClose} className="btn btn-secondary btn-sm">✕ Close</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {[
            ['Code', fee.code],
            ['Type', fee.type],
            ['Category', fee.category],
            ['Calculation', fee.calcMethod],
            ['Currency', fee.currency],
            ['Default Amount', fee.currency === '%' ? `${fee.defaultAmount}%` : fee.defaultAmount ? `₤${fee.defaultAmount}` : 'Product-specific'],
            ['Minimum', fee.minimumAmount ? `₤${fee.minimumAmount}` : '—'],
            ['Maximum', fee.maximumAmount ? `₤${fee.maximumAmount}` : '—'],
            ['VAT', fee.vatApplicable ? `${fee.vatRate}%` : 'Exempt'],
            ['Posting Account', fee.postingAccount],
            ['Grace Days', fee.graceDays === 0 ? 'None' : `${fee.graceDays} day(s)`],
          ].map(([label, value]) => (
            <div key={label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, borderBottom: '1px solid var(--border-subtle)', padding: '4px 0' }}>
              <span style={{ color: 'var(--text-muted)' }}>{label}</span>
              <span style={{ fontWeight: 600 }}>{value ?? '—'}</span>
            </div>
          ))}
        </div>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--primary-200)', marginBottom: 8 }}>📋 Trigger Condition</div>
          <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6, background: 'var(--bg-base)', padding: '10px 12px', borderRadius: 'var(--radius-md)', marginBottom: 12 }}>{fee.triggerCondition}</div>
          {Object.keys(fee.productDefaults || {}).length > 0 && (
            <>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--gold-300)', marginBottom: 8 }}>Per-Product Amounts</div>
              {Object.entries(fee.productDefaults).map(([prod, val]) => (
                <div key={prod} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, padding: '4px 0', borderBottom: '1px solid var(--border-subtle)' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>{prod}</span>
                  <span style={{ fontWeight: 700, color: 'var(--gold-300)' }}>{fee.currency === '%' ? `${val}%` : `₤${val}`}</span>
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
