import { useState } from 'react'
import { transactionTypes } from '../../data/transactionData'
import { useNavigate } from 'react-router-dom'

export function TxModuleNav({ active }) {
  const navigate = useNavigate()
  const items = [
    { key: 'catalogue', label: '📚 Catalogue',      href: '/transactions/catalogue' },
    { key: 'authflow',  label: '🔄 Auth Flow',      href: '/transactions/authflow'  },
    { key: 'balance',   label: '⚖️ Balance Map',    href: '/transactions/balance'   },
    { key: 'posting',   label: '✍️ Manual Posting', href: '/transactions/posting'   },
  ]
  return (
    <div className="flex gap-1 mb-6" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', padding: 4, width: 'fit-content' }}>
      {items.map(item => (
        <button key={item.key} onClick={() => navigate(item.href)}
          style={{ padding: '7px 16px', borderRadius: 'var(--radius-md)', fontSize: 12, fontWeight: 700, cursor: 'pointer', border: 'none', transition: 'all 0.15s', background: active === item.key ? 'linear-gradient(135deg, var(--primary-400), var(--primary-300))' : 'transparent', color: active === item.key ? '#fff' : 'var(--text-secondary)' }}>
          {item.label}
        </button>
      ))}
    </div>
  )
}

const CATEGORY_COLORS = { Debit: '#dc2626', Credit: '#16a34a', Inquiry: '#0284c7', Service: '#7c3aed' }

export default function TransactionCatalogue() {
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [selectedTx, setSelectedTx] = useState(null)
  const [searchQ, setSearchQ] = useState('')

  const categories = ['all', ...new Set(transactionTypes.map(t => t.category))]
  const filtered = transactionTypes.filter(t => {
    const matchCat = categoryFilter === 'all' || t.category === categoryFilter
    const matchQ = !searchQ || t.label.toLowerCase().includes(searchQ.toLowerCase()) || t.code.toLowerCase().includes(searchQ.toLowerCase()) || t.channels.some(c => c.toLowerCase().includes(searchQ.toLowerCase()))
    return matchCat && matchQ
  })

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Transaction Processing</h1>
          <p className="page-subtitle">Complete transaction type catalogue with processing rules · {transactionTypes.length} types configured</p>
        </div>
      </div>

      <TxModuleNav active="catalogue" />

      {/* Filters */}
      <div className="flex gap-3 mb-5" style={{ flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ display: 'flex', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
          {categories.map(cat => (
            <button key={cat} onClick={() => setCategoryFilter(cat)}
              style={{ padding: '7px 14px', fontSize: 11, fontWeight: 700, cursor: 'pointer', border: 'none', transition: 'all 0.15s',
                background: categoryFilter === cat ? (CATEGORY_COLORS[cat] || 'var(--primary-400)') : 'var(--bg-base)',
                color: categoryFilter === cat ? '#fff' : 'var(--text-secondary)' }}>
              {cat === 'all' ? 'All' : cat}
            </button>
          ))}
        </div>
        <div className="search-input-wrapper">
          <SearchIcon />
          <input className="search-input" placeholder="Search by type, code or channel..." value={searchQ} onChange={e => setSearchQ(e.target.value)} style={{ minWidth: 240 }} />
        </div>
      </div>

      {/* Summary cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))', gap: 12, marginBottom: 24 }}>
        {filtered.map(tx => (
          <TxCard key={tx.code} tx={tx} onClick={() => setSelectedTx(selectedTx?.code === tx.code ? null : tx)} selected={selectedTx?.code === tx.code} />
        ))}
      </div>

      {/* Detail panel */}
      {selectedTx && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
          <ProcessingRulesPanel tx={selectedTx} />
          <TxAttributesPanel tx={selectedTx} />
        </div>
      )}

      {/* Matrix table */}
      <div className="table-container">
        <div className="table-toolbar">
          <span className="table-title">Transaction Type Matrix</span>
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Click a card above to expand processing rules</span>
        </div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Type</th>
                <th>Category</th>
                <th>Channels</th>
                <th>Auth Type</th>
                <th>Offline?</th>
                <th>PIN Req.</th>
                <th>OTP Req.</th>
                <th>Grace Period</th>
                <th>Day-1 Interest</th>
                <th>Surcharge</th>
                <th>Reversible</th>
                <th>Settlement</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(tx => (
                <tr key={tx.code} onClick={() => setSelectedTx(selectedTx?.code === tx.code ? null : tx)}
                  style={{ cursor: 'pointer', background: selectedTx?.code === tx.code ? 'rgba(53,99,212,0.06)' : undefined }}>
                  <td>
                    <div className="flex items-center gap-2">
                      <span style={{ fontSize: 16 }}>{tx.icon}</span>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 12 }}>{tx.label}</div>
                        <div style={{ fontSize: 9, fontFamily: 'JetBrains Mono', color: 'var(--text-muted)' }}>{tx.code}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span style={{ background: (CATEGORY_COLORS[tx.category] || '#64748b') + '22', color: CATEGORY_COLORS[tx.category] || '#64748b', padding: '2px 8px', borderRadius: 'var(--radius-full)', fontSize: 11, fontWeight: 700 }}>
                      {tx.category}
                    </span>
                  </td>
                  <td>
                    <div className="flex gap-1 flex-wrap">
                      {tx.channels.map(ch => <span key={ch} style={{ background: 'rgba(53,99,212,0.1)', color: 'var(--primary-200)', padding: '1px 6px', borderRadius: 'var(--radius-sm)', fontSize: 9, fontWeight: 600 }}>{ch}</span>)}
                    </div>
                  </td>
                  <td style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{tx.authorizationType}</td>
                  <BoolTd val={tx.offlineAllowed} />
                  <BoolTd val={tx.requiresPin} />
                  <BoolTd val={tx.requiresOtp} />
                  <BoolTd val={tx.gracePeriodApplies} trueColor="#16a34a" falseColor="#94a3b8" />
                  <BoolTd val={tx.interestFromDay1} trueColor="#dc2626" falseColor="#94a3b8" />
                  <td>{tx.surchargeApplicable ? <span style={{ color: '#f87171', fontWeight: 700 }}>{tx.surchargeRate}%</span> : <span style={{ color: 'var(--text-muted)' }}>—</span>}</td>
                  <BoolTd val={tx.reversible} />
                  <td style={{ fontSize: 11, color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>{tx.settlementType}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function TxCard({ tx, onClick, selected }) {
  const catColor = CATEGORY_COLORS[tx.category] || '#64748b'
  return (
    <div onClick={onClick} className="card" style={{ borderLeft: `4px solid ${catColor}`, cursor: 'pointer', border: selected ? `2px solid var(--primary-400)` : `1px solid var(--border-subtle)`, borderLeft: `4px solid ${catColor}`, boxShadow: selected ? 'var(--shadow-glow)' : undefined, transition: 'all 0.2s' }}>
      <div className="flex items-center gap-3" style={{ marginBottom: 10 }}>
        <span style={{ fontSize: 22 }}>{tx.icon}</span>
        <div>
          <div style={{ fontWeight: 700, fontSize: 13 }}>{tx.label}</div>
          <span style={{ background: catColor + '22', color: catColor, padding: '1px 7px', borderRadius: 'var(--radius-full)', fontSize: 10, fontWeight: 700 }}>{tx.category}</span>
        </div>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 8 }}>
        {tx.channels.map(ch => <span key={ch} style={{ background: 'var(--bg-base)', border: '1px solid var(--border-default)', padding: '1px 6px', borderRadius: 'var(--radius-sm)', fontSize: 10, color: 'var(--text-secondary)' }}>{ch}</span>)}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 4 }}>
        {tx.requiresPin && <SmallChip label="PIN" color="#7c3aed" />}
        {tx.requiresOtp && <SmallChip label="OTP" color="#0284c7" />}
        {tx.offlineAllowed && <SmallChip label="Offline" color="#d97706" />}
        {tx.gracePeriodApplies && <SmallChip label="Grace" color="#16a34a" />}
        {tx.interestFromDay1 && <SmallChip label="Day-1 Int." color="#dc2626" />}
        {tx.surchargeApplicable && <SmallChip label={`+${tx.surchargeRate}%`} color="#ea580c" />}
      </div>
      <div style={{ marginTop: 8, fontSize: 10, color: 'var(--text-muted)' }}>{tx.authorizationType} · {tx.settlementType}</div>
    </div>
  )
}

function SmallChip({ label, color }) {
  return <span style={{ background: color + '1a', color, padding: '1px 6px', borderRadius: 'var(--radius-sm)', fontSize: 9, fontWeight: 700 }}>{label}</span>
}

function ProcessingRulesPanel({ tx }) {
  return (
    <div className="card">
      <div className="section-title">⚙️ Processing Rules — {tx.label}</div>
      <ol style={{ paddingLeft: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {tx.processingRules.map((rule, i) => (
          <li key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
            <span style={{ background: 'linear-gradient(135deg, var(--primary-400), var(--primary-300))', color: '#fff', width: 20, height: 20, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, flexShrink: 0, marginTop: 1 }}>{i + 1}</span>
            <span style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{rule}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

function TxAttributesPanel({ tx }) {
  const eff = tx.balanceEffect
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className="card">
        <div className="section-title">💰 Balance Component Effects</div>
        {Object.entries(eff).map(([key, val]) => {
          const labels = { availableLimit: 'Available Limit', outstandingBalance: 'Outstanding Balance', blockedAmount: 'Blocked Amount', surplusAmount: 'Surplus Amount' }
          const color = val === '+' ? '#16a34a' : val === '-' ? '#dc2626' : val.includes('+→') ? '#d97706' : 'var(--text-muted)'
          return (
            <div key={key} style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 0', borderBottom: '1px solid var(--border-subtle)', fontSize: 13 }}>
              <span style={{ color: 'var(--text-secondary)' }}>{labels[key]}</span>
              <span style={{ fontWeight: 700, color, fontFamily: 'JetBrains Mono' }}>{val}</span>
            </div>
          )
        })}
      </div>
      <div className="card">
        <div className="section-title">🌐 Technical Details</div>
        {[
          ['Auth Type', tx.authorizationType],
          ['Network', tx.processingNetwork],
          ['Settlement', tx.settlementType],
          ['Offline', tx.offlineAllowed ? 'Supported' : 'Online Only'],
        ].map(([label, value]) => (
          <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--border-subtle)', fontSize: 13 }}>
            <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
            <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function BoolTd({ val, trueColor = '#4ade80', falseColor = '#f87171' }) {
  return <td style={{ textAlign: 'center', fontWeight: 700, fontSize: 13, color: val ? trueColor : falseColor }}>{val ? '✓' : '—'}</td>
}

function SearchIcon() {
  return (
    <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" style={{ position: 'absolute', left: 10, color: 'var(--text-muted)' }}>
      <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
    </svg>
  )
}
