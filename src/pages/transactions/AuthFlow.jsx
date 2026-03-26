import { useState } from 'react'
import { authFlowSteps, onlineOfflineRules, baseIISpec } from '../../data/transactionData'
import { TxModuleNav } from './TransactionCatalogue'

const PHASE_COLORS = {
  'Initiation': '#7c3aed',
  'Routing':    '#0284c7',
  'Issuer Host':'#3563d4',
  'Rule Engine':'#d97706',
  'Balance Check': '#16a34a',
  'Decision':   '#16a34a',
  'Response':   '#0284c7',
  'Hold':       '#ea580c',
  'Settlement': '#dc2626',
  'Statement':  '#475569',
}

export default function AuthFlow() {
  const [activeStep, setActiveStep] = useState(null)
  const [mode, setMode] = useState('online')

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">End-to-End Authorisation Flow</h1>
          <p className="page-subtitle">10-step authentication pipeline · Real-time limit checks · Rule engine integration</p>
        </div>
      </div>

      <TxModuleNav active="authflow" />

      {/* Online / Offline toggle */}
      <div style={{ display: 'flex', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', overflow: 'hidden', width: 'fit-content', marginBottom: 24 }}>
        {[['online','🌐 Online Flow'],['offline','📴 Offline Flow'],['baseiI','🗂️ Base II Acceptance']].map(([val, label]) => (
          <button key={val} onClick={() => setMode(val)} style={{ padding: '8px 18px', fontSize: 12, fontWeight: 700, cursor: 'pointer', border: 'none', transition: 'all 0.15s', background: mode === val ? 'var(--primary-400)' : 'var(--bg-base)', color: mode === val ? '#fff' : 'var(--text-secondary)' }}>
            {label}
          </button>
        ))}
      </div>

      {mode === 'online' && (
        <>
          {/* Flow diagram */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12, marginBottom: 28 }}>
            {authFlowSteps.map((step, i) => {
              const color = PHASE_COLORS[step.phase] || '#64748b'
              const isActive = activeStep?.id === step.id
              return (
                <div key={step.id} onClick={() => setActiveStep(isActive ? null : step)}
                  style={{ position: 'relative', cursor: 'pointer', transition: 'all 0.2s' }}>
                  {/* Connector arrow (not last) */}
                  {i < authFlowSteps.length - 1 && i % 5 !== 4 && (
                    <div style={{ position: 'absolute', right: -8, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', fontSize: 14, zIndex: 2 }}>›</div>
                  )}
                  <div style={{ background: isActive ? color + '22' : 'var(--bg-card)', border: `2px solid ${isActive ? color : 'var(--border-subtle)'}`, borderRadius: 'var(--radius-lg)', padding: '12px 10px', textAlign: 'center', boxShadow: isActive ? '0 0 0 3px ' + color + '33' : undefined }}>
                    <div style={{ fontSize: 22, marginBottom: 4 }}>{step.icon}</div>
                    <div style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color, marginBottom: 3 }}>{step.phase}</div>
                    <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.3, marginBottom: 4 }}>{step.step}</div>
                    <div style={{ fontSize: 10, color: 'var(--text-muted)', fontFamily: 'JetBrains Mono' }}>{step.latency}</div>
                  </div>
                  <div style={{ position: 'absolute', top: -8, left: 8, background: color, color: '#fff', width: 18, height: 18, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, fontWeight: 800 }}>{step.id}</div>
                </div>
              )
            })}
          </div>

          {/* Step detail panel */}
          {activeStep && (
            <div className="card" style={{ marginBottom: 24, borderLeft: `4px solid ${PHASE_COLORS[activeStep.phase] || '#64748b'}` }}>
              <div className="flex items-center gap-3" style={{ marginBottom: 12 }}>
                <span style={{ fontSize: 24 }}>{activeStep.icon}</span>
                <div>
                  <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: PHASE_COLORS[activeStep.phase] || 'var(--primary-200)' }}>Step {activeStep.id} · {activeStep.phase} · {activeStep.actor}</div>
                  <div style={{ fontSize: 18, fontWeight: 700 }}>{activeStep.step}</div>
                </div>
                <div style={{ marginLeft: 'auto', background: 'var(--bg-base)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', padding: '6px 12px', textAlign: 'center' }}>
                  <div style={{ fontSize: 9, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Latency</div>
                  <div style={{ fontFamily: 'JetBrains Mono', fontSize: 13, fontWeight: 700, color: 'var(--primary-200)' }}>{activeStep.latency}</div>
                </div>
              </div>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 14, lineHeight: 1.6 }}>{activeStep.detail}</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 8 }}>
                {activeStep.checks.map((check, j) => (
                  <div key={j} style={{ display: 'flex', gap: 8, padding: '8px 10px', background: 'var(--bg-base)', borderRadius: 'var(--radius-md)', fontSize: 12 }}>
                    <span style={{ color: PHASE_COLORS[activeStep.phase] || 'var(--primary-200)', flexShrink: 0 }}>✓</span>
                    <span style={{ color: 'var(--text-secondary)' }}>{check}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ISO Response codes reference */}
          <div className="card">
            <div className="section-title">📟 ISO 8583 Response Codes Reference</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 8 }}>
              {[
                { code: '00', label: 'Approved', color: '#16a34a' },
                { code: '51', label: 'Insufficient Funds', color: '#dc2626' },
                { code: '54', label: 'Expired Card', color: '#d97706' },
                { code: '55', label: 'Incorrect PIN', color: '#dc2626' },
                { code: '57', label: 'Txn Not Permitted', color: '#dc2626' },
                { code: '61', label: 'Exceeds Withdrawal Limit', color: '#ea580c' },
                { code: '62', label: 'Restricted Card', color: '#7c3aed' },
                { code: '65', label: 'Exceeds Frequency Limit', color: '#ea580c' },
                { code: '78', label: 'Card Not Activated', color: '#0284c7' },
                { code: '91', label: 'Issuer Unavailable', color: '#475569' },
                { code: '96', label: 'System Malfunction', color: '#475569' },
              ].map(r => (
                <div key={r.code} style={{ display: 'flex', gap: 10, padding: '8px 10px', background: 'var(--bg-base)', borderRadius: 'var(--radius-md)', alignItems: 'center' }}>
                  <span style={{ fontFamily: 'JetBrains Mono', fontWeight: 800, fontSize: 14, color: r.color, minWidth: 22 }}>{r.code}</span>
                  <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{r.label}</span>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {mode === 'offline' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <div className="card">
            <div className="section-title">📴 Offline Transaction Processing</div>
            <div style={{ marginBottom: 14, padding: '10px 14px', background: 'rgba(217,119,6,0.08)', border: '1px solid rgba(217,119,6,0.2)', borderRadius: 'var(--radius-md)' }}>
              <div style={{ fontWeight: 700, color: 'var(--gold-300)', fontSize: 12, marginBottom: 4 }}>⚠️ Risk Warning</div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Offline transactions bypass issuer validation. Financial risk is borne by the acquirer if the card is hotlisted between terminal capture and Base II clearing.</div>
            </div>
            {[
              ['Floor Limit', 'EGP 500 (CBE mandate for contactless)'],
              ['Channels', 'Contactless POS, Low-value POS'],
              ['Auth', 'Local terminal decision (no host)'],
              ['Fraud Risk', 'Higher — no real-time fraud check'],
              ['Posting', 'Via Base II clearing file (T+1 to T+3)'],
            ].map(([label, value]) => (
              <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 0', borderBottom: '1px solid var(--border-subtle)', fontSize: 13 }}>
                <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
                <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{value}</span>
              </div>
            ))}
          </div>
          <div className="card">
            <div className="section-title">🆚 Online vs Offline Comparison</div>
            <table style={{ width: '100%', fontSize: 12, borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  <th style={{ textAlign: 'left', padding: '6px 0', color: 'var(--text-muted)', fontSize: 10, textTransform: 'uppercase', borderBottom: '1px solid var(--border-default)' }}>Attribute</th>
                  <th style={{ textAlign: 'center', padding: '6px 0', color: '#3563d4', fontSize: 10, textTransform: 'uppercase', borderBottom: '1px solid var(--border-default)' }}>Online</th>
                  <th style={{ textAlign: 'center', padding: '6px 0', color: '#d97706', fontSize: 10, textTransform: 'uppercase', borderBottom: '1px solid var(--border-default)' }}>Offline</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Host Contact', '✓ Always', 'None'],
                  ['Limit Check', 'Real-time', 'Floor limit only'],
                  ['Fraud Check', 'Real-time ML', '✕ Deferred'],
                  ['Status Check', 'Real-time', '✕ None'],
                  ['Auth Hold', 'Immediate', '✕ None'],
                  ['Posting', 'T+1 to T+3', 'T+1 to T+3 via Base II'],
                  ['Dispute Risk', 'Low', 'Higher'],
                ].map(([attr, onl, off]) => (
                  <tr key={attr}>
                    <td style={{ padding: '7px 0', borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-secondary)' }}>{attr}</td>
                    <td style={{ textAlign: 'center', padding: '7px 0', borderBottom: '1px solid var(--border-subtle)', color: '#4ade80', fontWeight: 600 }}>{onl}</td>
                    <td style={{ textAlign: 'center', padding: '7px 0', borderBottom: '1px solid var(--border-subtle)', color: '#fb923c', fontWeight: 600 }}>{off}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {mode === 'baseiI' && (
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
            <div className="card">
              <div className="section-title">🗂️ Base II File Specification</div>
              {[
                ['File Type', baseIISpec.fileType],
                ['Format', baseIISpec.format],
                ['Schedule', baseIISpec.transmissionSchedule],
              ].map(([k, v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 0', borderBottom: '1px solid var(--border-subtle)', fontSize: 13 }}>
                  <span style={{ color: 'var(--text-secondary)' }}>{k}</span>
                  <span style={{ fontWeight: 600 }}>{v}</span>
                </div>
              ))}
              <div style={{ marginTop: 12 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--primary-200)', marginBottom: 8 }}>Key Data Elements</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
                  {baseIISpec.fields.map(f => (
                    <div key={f.tag} style={{ background: 'var(--bg-base)', borderRadius: 'var(--radius-sm)', padding: '5px 8px', fontSize: 11 }}>
                      <span style={{ fontFamily: 'JetBrains Mono', fontWeight: 700, color: 'var(--primary-200)' }}>{f.tag}</span>
                      <span style={{ color: 'var(--text-secondary)', marginLeft: 6 }}>{f.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="card">
              <div className="section-title">✅ File Validation Steps</div>
              <ol style={{ paddingLeft: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 7 }}>
                {baseIISpec.validationSteps.map((step, i) => (
                  <li key={i} style={{ display: 'flex', gap: 8, fontSize: 12 }}>
                    <span style={{ background: 'var(--primary-400)', color: '#fff', width: 18, height: 18, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, fontWeight: 800, flexShrink: 0 }}>{i + 1}</span>
                    <span style={{ color: 'var(--text-secondary)', lineHeight: 1.5 }}>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div className="card">
            <div className="section-title">⚖️ Reconciliation Rules</div>
            <div className="flex flex-col gap-3">
              {baseIISpec.reconciliation.map((r, i) => (
                <div key={i} style={{ display: 'flex', gap: 10, padding: '10px 14px', background: 'var(--bg-base)', borderRadius: 'var(--radius-md)', fontSize: 13 }}>
                  <span style={{ color: 'var(--gold-300)', flexShrink: 0 }}>⚠️</span>
                  <span style={{ color: 'var(--text-secondary)' }}>{r}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
