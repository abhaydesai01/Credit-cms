import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { mockBinRanges, mockProducts } from '../../data/schemeData'
import { HierarchyBreadcrumb } from './SchemeList'

// ── Luhn Algorithm ────────────────────────────────────────
function luhnCheck(num) {
  const digits = num.replace(/\D/g, '').split('').reverse()
  let sum = 0
  for (let i = 0; i < digits.length; i++) {
    let d = parseInt(digits[i])
    if (i % 2 === 1) { d *= 2; if (d > 9) d -= 9 }
    sum += d
  }
  return sum % 10 === 0
}

function luhnComplete(partial) {
  const base = partial + '0'
  const digits = base.replace(/\D/g, '').split('').reverse()
  let sum = 0
  for (let i = 0; i < digits.length; i++) {
    let d = parseInt(digits[i])
    if (i % 2 !== 0) { d *= 2; if (d > 9) d -= 9 }
    sum += d
  }
  const checkDigit = (10 - (sum % 10)) % 10
  return partial + checkDigit
}

export default function BinManagement() {
  const navigate = useNavigate()
  const [showForm, setShowForm] = useState(false)
  const [luhnInput, setLuhnInput] = useState('')
  const [generatedPan, setGeneratedPan] = useState('')

  const luhnValid = luhnInput.length === 16 ? luhnCheck(luhnInput) : null

  const handleGenerate = () => {
    if (luhnInput.length >= 6 && luhnInput.length <= 15) {
      const padded = luhnInput.padEnd(15, '0')
      setGeneratedPan(luhnComplete(padded))
    }
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">BIN / PAN Range Management</h1>
          <p className="page-subtitle">Bank Identification Number allocation and Luhn validation · {mockBinRanges.length} active ranges</p>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-secondary" onClick={() => navigate('/configuration/products')}>← Products</button>
          <button className="btn btn-primary" onClick={() => setShowForm(true)}><PlusIcon /> Allocate BIN Range</button>
        </div>
      </div>

      <HierarchyBreadcrumb active={3} />

      {/* BIN Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 16, marginBottom: 24 }}>
        {mockBinRanges.map(b => <BinCard key={b.id} bin={b} />)}
      </div>

      {/* Luhn Validator Tool */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
        <div className="card">
          <div className="section-title">🔢 Luhn Algorithm Validator</div>
          <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 14 }}>
            Validate a 16-digit PAN using the Luhn (mod 10) checksum algorithm, or generate a valid check digit from a partial PAN.
          </p>
          <div className="form-field" style={{ marginBottom: 14 }}>
            <label className="form-label">Enter PAN (16 digits to validate, 6–15 to generate)</label>
            <input className={`form-input font-mono ${luhnValid === false ? 'error' : ''}`}
              placeholder="4556 0000 0000 0000"
              maxLength={19}
              value={luhnInput}
              onChange={e => { setLuhnInput(e.target.value.replace(/\D/g, '')); setGeneratedPan('') }}
            />
            {luhnValid === true && (
              <span style={{ fontSize: 12, color: '#4ade80', fontWeight: 700 }}>✓ Luhn Check PASSED – Valid PAN</span>
            )}
            {luhnValid === false && (
              <span className="form-error">✕ Luhn Check FAILED – Invalid PAN</span>
            )}
          </div>
          <div className="flex gap-2">
            <button className="btn btn-primary btn-sm" onClick={handleGenerate} disabled={luhnInput.length < 6 || luhnInput.length >= 16}>
              Generate Check Digit
            </button>
            <button className="btn btn-secondary btn-sm" onClick={() => { setLuhnInput(''); setGeneratedPan('') }}>Clear</button>
          </div>
          {generatedPan && (
            <div style={{ marginTop: 14, background: 'rgba(21,128,61,0.1)', border: '1px solid rgba(21,128,61,0.3)', borderRadius: 'var(--radius-md)', padding: '10px 14px' }}>
              <div style={{ fontSize: 11, color: '#4ade80', fontWeight: 700, marginBottom: 4 }}>✓ Generated Valid PAN</div>
              <div className="font-mono" style={{ fontSize: 18, fontWeight: 700, letterSpacing: '0.15em', color: 'var(--text-primary)' }}>
                {generatedPan.replace(/(.{4})/g, '$1 ').trim()}
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>Luhn-compliant · Check digit: {generatedPan.slice(-1)}</div>
            </div>
          )}
        </div>

        <div className="card">
          <div className="section-title">📋 BIN Allocation Rules</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { icon: '🌐', title: 'Scheme Prefix Lock', desc: 'Visa BINs must start with 4; Mastercard with 51–55; Amex with 34 or 37.' },
              { icon: '🔢', title: 'Luhn Compliance', desc: 'All PANs must pass Luhn check before issuance. System validates at card creation time.' },
              { icon: '📏', title: 'PAN Length', desc: 'Visa/Mastercard: 16 digits. Amex: 15 digits. Enforced per scheme.' },
              { icon: '🔒', title: 'Range Isolation', desc: 'No two products may share overlapping PAN ranges. Gap of ≥1 required between ranges.' },
              { icon: '⚠️', title: 'Capacity Threshold', desc: 'Alerts generated when >80% of BIN range capacity is consumed. Expansion requires CBE approval.' },
              { icon: '🏦', title: 'Issuer Code', desc: 'First 6 digits (BIN) registered with Visa/Mastercard and the Central Bank of Egypt.' },
            ].map(r => (
              <div key={r.title} style={{ display: 'flex', gap: 10, padding: '8px 0', borderBottom: '1px solid var(--border-subtle)' }}>
                <span style={{ fontSize: 18, flexShrink: 0 }}>{r.icon}</span>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 2 }}>{r.title}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{r.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* BIN Range Table */}
      <div className="table-container">
        <div className="table-toolbar">
          <span className="table-title">BIN Range Registry</span>
        </div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>BIN ID</th>
                <th>BIN (6-digit)</th>
                <th>Product</th>
                <th>Scheme</th>
                <th>PAN Range Start</th>
                <th>PAN Range End</th>
                <th>PAN Length</th>
                <th>Issuing Geography</th>
                <th>Allocated PANs</th>
                <th>Utilisation</th>
                <th>Luhn</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {mockBinRanges.map(b => {
                const util = Math.round((b.allocated / (b.allocated + b.available)) * 100)
                return (
                  <tr key={b.id}>
                    <td><span className="font-mono text-xs" style={{ color: 'var(--primary-200)' }}>{b.id}</span></td>
                    <td>
                      <span className="font-mono" style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '0.06em' }}>
                        {b.bin}
                      </span>
                    </td>
                    <td style={{ fontSize: 12, fontWeight: 600 }}>{b.productName}</td>
                    <td>
                      <span style={{ background: b.schemeCode === 'VISA' ? 'rgba(26,31,113,0.3)' : 'rgba(235,0,27,0.15)', color: b.schemeCode === 'VISA' ? '#9daae8' : '#f87171', padding: '2px 8px', borderRadius: 'var(--radius-full)', fontSize: 11, fontWeight: 700 }}>
                        {b.schemeCode}
                      </span>
                    </td>
                    <td><span className="font-mono text-xs">{b.panRangeStart}</span></td>
                    <td><span className="font-mono text-xs">{b.panRangeEnd}</span></td>
                    <td style={{ textAlign: 'center' }}>{b.panLength}</td>
                    <td style={{ color: 'var(--text-secondary)' }}>{b.geography} · {b.issuerCode}</td>
                    <td style={{ fontWeight: 700 }}>{b.allocated.toLocaleString()}</td>
                    <td>
                      <div style={{ minWidth: 100 }}>
                        <div className="limit-gauge-bar">
                          <div className={`limit-gauge-fill ${util >= 80 ? 'high' : util >= 50 ? 'medium' : 'low'}`} style={{ width: `${util}%` }} />
                        </div>
                        <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>{util}%</div>
                      </div>
                    </td>
                    <td>
                      {b.luhnValidated
                        ? <span style={{ color: '#4ade80', fontSize: 12, fontWeight: 700 }}>✓ Valid</span>
                        : <span style={{ color: '#f87171', fontSize: 12, fontWeight: 700 }}>✕ Failed</span>}
                    </td>
                    <td><span className={`badge ${b.status === 'active' ? 'badge-active' : 'badge-inactive'}`}>{b.status}</span></td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {showForm && <BinFormModal onClose={() => setShowForm(false)} />}
    </div>
  )
}

function BinCard({ bin: b }) {
  const util = Math.round((b.allocated / (b.allocated + b.available)) * 100)
  const schemeColor = b.schemeCode === 'VISA' ? '#1a1f71' : '#eb001b'
  return (
    <div className="card" style={{ borderTop: `3px solid ${schemeColor}` }}>
      <div className="flex justify-between items-center" style={{ marginBottom: 10 }}>
        <div>
          <div className="font-mono" style={{ fontSize: 22, fontWeight: 800, letterSpacing: '0.08em', color: 'var(--text-primary)' }}>{b.bin}</div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{b.productName}</div>
        </div>
        <span className={`badge ${b.status === 'active' ? 'badge-active' : 'badge-inactive'}`}>{b.status}</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px 12px', marginBottom: 12, fontSize: 12 }}>
        <div>
          <div style={{ fontSize: 9, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Range Start</div>
          <div className="font-mono" style={{ fontSize: 11, color: 'var(--primary-200)' }}>{b.panRangeStart}</div>
        </div>
        <div>
          <div style={{ fontSize: 9, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Range End</div>
          <div className="font-mono" style={{ fontSize: 11, color: 'var(--primary-200)' }}>{b.panRangeEnd}</div>
        </div>
      </div>
      <div style={{ marginBottom: 6 }}>
        <div className="flex justify-between" style={{ fontSize: 11, color: 'var(--text-secondary)', marginBottom: 4 }}>
          <span>{b.allocated.toLocaleString()} PANs allocated</span>
          <span>{util}% used {util >= 80 ? '⚠️' : ''}</span>
        </div>
        <div className="limit-gauge-bar">
          <div className={`limit-gauge-fill ${util >= 80 ? 'high' : util >= 50 ? 'medium' : 'low'}`} style={{ width: `${util}%` }} />
        </div>
      </div>
      <div className="flex justify-between" style={{ fontSize: 11, marginTop: 6 }}>
        <span style={{ color: 'var(--text-muted)' }}>{b.geography} · {b.issuerCode}</span>
        <span style={{ color: '#4ade80', fontWeight: 700 }}>✓ Luhn Valid</span>
      </div>
    </div>
  )
}

function BinFormModal({ onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" style={{ maxWidth: 640 }} onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <span className="modal-title">Allocate New BIN Range</span>
          <button className="btn btn-ghost btn-icon btn-sm" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <div className="form-grid">
            <div className="form-field">
              <label className="form-label">Parent Product <span className="required">*</span></label>
              <div className="select-wrapper">
                <select className="form-select">
                  {mockProducts.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
              </div>
            </div>
            <div className="form-field">
              <label className="form-label">BIN (6-digit) <span className="required">*</span></label>
              <input className="form-input font-mono" placeholder="e.g. 455630" maxLength={6} />
              <span className="form-hint">Must match scheme prefix. Visa: starts with 4; MC: 51–55.</span>
            </div>
            <div className="form-field">
              <label className="form-label">PAN Range Start <span className="required">*</span></label>
              <input className="form-input font-mono" placeholder="e.g. 4556300000000000" maxLength={16} />
            </div>
            <div className="form-field">
              <label className="form-label">PAN Range End <span className="required">*</span></label>
              <input className="form-input font-mono" placeholder="e.g. 4556309999999999" maxLength={16} />
            </div>
            <div className="form-field">
              <label className="form-label">Issuing Geography</label>
              <div className="select-wrapper">
                <select className="form-select">
                  <option value="EG">Egypt (EG)</option>
                  <option value="AE">UAE (AE)</option>
                  <option value="SA">Saudi Arabia (SA)</option>
                </select>
              </div>
            </div>
            <div className="form-field">
              <label className="form-label">Issuer Code</label>
              <input className="form-input font-mono" placeholder="e.g. NBEEG" defaultValue="NBEEG" />
            </div>
          </div>
          <div style={{ background: 'rgba(21,128,61,0.08)', border: '1px solid rgba(21,128,61,0.25)', borderRadius: 'var(--radius-md)', padding: '10px 14px', marginTop: 14 }}>
            <div style={{ fontSize: 12, color: '#4ade80', fontWeight: 700, marginBottom: 4 }}>Luhn Validation Rules</div>
            <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>
              System will auto-validate all PANs in this range for Luhn compliance at issuance. Non-compliant PANs are automatically skipped.
            </div>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={onClose}>Allocate Range</button>
        </div>
      </div>
    </div>
  )
}

function PlusIcon() { return <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg> }
