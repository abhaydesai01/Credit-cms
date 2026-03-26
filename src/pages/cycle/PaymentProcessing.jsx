import { useState } from 'react'
import { paymentChannels, claimFileSpec } from '../../data/cycleData'
import { CycleModuleNav } from './CycleConfig'

export default function PaymentProcessing() {
  const [activeChannel, setActiveChannel] = useState(paymentChannels[0])
  const [activeView, setActiveView] = useState('channels')

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Payment Processing Engine</h1>
          <p className="page-subtitle">ATM · POS · GUI · CBS File Exchange · Claim file spec · CBS integration</p>
        </div>
      </div>
      <CycleModuleNav active="payments" />

      <div style={{ display: 'flex', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', overflow: 'hidden', width: 'fit-content', marginBottom: 24 }}>
        {[['channels','💳 Payment Channels'],['claimfile','📄 Claim File Spec'],['cbsflow','🏦 CBS Integration']].map(([v,l]) => (
          <button key={v} onClick={() => setActiveView(v)} style={{ padding: '8px 18px', fontSize: 12, fontWeight: 700, cursor: 'pointer', border: 'none', transition: 'all 0.15s', background: activeView === v ? 'linear-gradient(135deg, #16a34a, #059669)' : 'var(--bg-base)', color: activeView === v ? '#fff' : 'var(--text-secondary)' }}>{l}</button>
        ))}
      </div>

      {activeView === 'channels' && (
        <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: 20 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {paymentChannels.map(ch => (
              <div key={ch.id} onClick={() => setActiveChannel(ch)}
                style={{ padding: '14px', border: `2px solid ${activeChannel.id === ch.id ? ch.color : 'var(--border-subtle)'}`, borderRadius: 'var(--radius-lg)', cursor: 'pointer', background: activeChannel.id === ch.id ? ch.color + '10' : 'var(--bg-card)', transition: 'all 0.15s' }}>
                <div style={{ fontSize: 24, marginBottom: 6 }}>{ch.icon}</div>
                <div style={{ fontWeight: 700, fontSize: 14, color: activeChannel.id === ch.id ? ch.color : 'var(--text-primary)' }}>{ch.channel}</div>
                <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>{ch.description.slice(0, 50)}…</div>
              </div>
            ))}
          </div>
          <div>
            <div className="card" style={{ borderLeft: `4px solid ${activeChannel.color}`, marginBottom: 16 }}>
              <div className="flex items-center gap-3" style={{ marginBottom: 10 }}>
                <span style={{ fontSize: 32 }}>{activeChannel.icon}</span>
                <div>
                  <div style={{ fontSize: 18, fontWeight: 700 }}>{activeChannel.channel}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{activeChannel.description}</div>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {[
                  ['Methods', activeChannel.supportedMethods.join(', ')],
                  ['Auth', activeChannel.authRequired],
                  ['Max/Tx', typeof activeChannel.maxAmountPerTx === 'number' ? `₤${activeChannel.maxAmountPerTx.toLocaleString()}` : activeChannel.maxAmountPerTx],
                  ['Daily Limit', typeof activeChannel.dailyLimit === 'number' ? `₤${activeChannel.dailyLimit.toLocaleString()}` : activeChannel.dailyLimit],
                  ['Cutoff', activeChannel.cutoffTime],
                  ['Settlement', activeChannel.settlementSpeed],
                ].map(([k, v]) => (
                  <div key={k} style={{ background: 'var(--bg-base)', borderRadius: 'var(--radius-md)', padding: '8px 12px' }}>
                    <div style={{ fontSize: 9, color: 'var(--text-muted)', textTransform: 'uppercase' }}>{k}</div>
                    <div style={{ fontWeight: 600, fontSize: 12 }}>{v}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="card" style={{ marginBottom: 16 }}>
              <div className="section-title">🛡️ Validation Rules</div>
              {activeChannel.validationRules.map((r, i) => (
                <div key={i} style={{ display: 'flex', gap: 8, padding: '5px 10px', background: 'var(--bg-base)', borderRadius: 'var(--radius-sm)', fontSize: 12, color: 'var(--text-secondary)', marginBottom: 4 }}>
                  <span style={{ color: activeChannel.color, fontWeight: 800 }}>✓</span><span>{r}</span>
                </div>
              ))}
            </div>
            <div className="card">
              <div className="section-title">🔄 Posting Flow</div>
              <div className="flex gap-2 flex-wrap" style={{ alignItems: 'center' }}>
                {activeChannel.postingFlow.split(' → ').map((s, i, a) => (
                  <span key={i} className="flex items-center gap-2">
                    <span style={{ background: activeChannel.color + '18', color: activeChannel.color, padding: '4px 10px', borderRadius: 'var(--radius-md)', fontSize: 11, fontWeight: 700 }}>{s}</span>
                    {i < a.length - 1 && <span style={{ color: 'var(--text-muted)' }}>→</span>}
                  </span>
                ))}
              </div>
            </div>
            <div className="table-container" style={{ marginTop: 16 }}>
              <div className="table-toolbar"><span className="table-title">Channel Comparison</span></div>
              <div className="table-scroll">
                <table>
                  <thead><tr><th>Channel</th><th>Auth</th><th>Max/Tx</th><th>Settlement</th><th>Overpay</th></tr></thead>
                  <tbody>
                    {paymentChannels.map(ch => (
                      <tr key={ch.id} onClick={() => setActiveChannel(ch)} style={{ cursor: 'pointer', background: activeChannel.id === ch.id ? ch.color + '08' : undefined }}>
                        <td><span style={{ fontSize: 16, marginRight: 6 }}>{ch.icon}</span><span style={{ fontWeight: 600, color: ch.color }}>{ch.channel}</span></td>
                        <td style={{ fontSize: 11 }}>{ch.authRequired}</td>
                        <td style={{ fontFamily: 'JetBrains Mono', fontSize: 11 }}>{typeof ch.maxAmountPerTx === 'number' ? `₤${ch.maxAmountPerTx.toLocaleString()}` : ch.maxAmountPerTx}</td>
                        <td style={{ fontSize: 11 }}>{ch.settlementSpeed}</td>
                        <td style={{ fontSize: 11, fontWeight: 700, color: ch.id === 'CH-POS' ? '#f87171' : '#4ade80' }}>{ch.id === 'CH-POS' ? 'No' : 'Yes'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeView === 'claimfile' && <ClaimFileView />}
      {activeView === 'cbsflow' && <CbsFlowView />}
    </div>
  )
}

function ClaimFileView() {
  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 20 }}>
        {[
          { label: 'File Name', value: claimFileSpec.fileName, color: '#3563d4', icon: '📄' },
          { label: 'Encoding', value: claimFileSpec.encoding, color: '#7c3aed', icon: '📝' },
          { label: 'Transfer', value: claimFileSpec.transferProtocol, color: '#16a34a', icon: '🔐' },
          { label: 'Response', value: claimFileSpec.responseWindow, color: '#d97706', icon: '⏱️' },
        ].map(m => (
          <div key={m.label} className="card" style={{ borderLeft: `4px solid ${m.color}` }}>
            <div className="flex items-center gap-2">
              <span style={{ fontSize: 20 }}>{m.icon}</span>
              <div>
                <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{m.label}</div>
                <div style={{ fontWeight: 700, fontSize: 12, color: m.color }}>{m.value}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 20 }}>
        <div className="card">
          <div className="section-title">⚡ Generation</div>
          {[['Trigger', claimFileSpec.generationTrigger], ['Schedule', claimFileSpec.generationSchedule], ['Response', claimFileSpec.responseFileName]].map(([k,v]) => (
            <div key={k} style={{ padding: '6px 0', borderBottom: '1px solid var(--border-subtle)', fontSize: 12 }}>
              <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{k}</div>
              <div style={{ fontWeight: 600 }}>{v}</div>
            </div>
          ))}
        </div>
        <div className="card">
          <div className="section-title">📋 Sample File</div>
          <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: '#4ade80', background: 'var(--bg-base)', padding: '10px', borderRadius: 'var(--radius-md)', lineHeight: 1.7 }}>
            <div>H|20260401|0001|CMS_CARDS|CBS_CORE|1250</div>
            <div>D|ACC-001|4532XXXX1234|CUS-001|15000.00|750.00|100.00|15000.00|0012345678|S|20260425|F|EGP</div>
            <div>D|ACC-002|5412XXXX5678|CUS-002|8500.00|425.00|5.00|425.00|0098765432|C|20260425|M|EGP</div>
            <div>T|1250|12500000.00|a1b2c3d4e5f6...</div>
          </div>
        </div>
      </div>
      {[
        { title: '📋 Header (H)', fields: claimFileSpec.headerFields, color: '#3563d4' },
        { title: '📄 Detail (D)', fields: claimFileSpec.detailFields, color: '#16a34a' },
        { title: '📋 Trailer (T)', fields: claimFileSpec.trailerFields, color: '#d97706' },
      ].map(s => (
        <div key={s.title} className="table-container" style={{ marginBottom: 16 }}>
          <div className="table-toolbar"><span className="table-title" style={{ color: s.color }}>{s.title}</span></div>
          <div className="table-scroll">
            <table>
              <thead><tr><th>Field</th><th>Type</th><th>Value</th><th>Description</th></tr></thead>
              <tbody>
                {s.fields.map(f => (
                  <tr key={f.field}>
                    <td style={{ fontFamily: 'JetBrains Mono', fontSize: 11, fontWeight: 700, color: s.color }}>{f.field}</td>
                    <td style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: 'var(--text-muted)' }}>{f.type}</td>
                    <td style={{ fontFamily: 'JetBrains Mono', fontSize: 11 }}>{f.value || f.example}</td>
                    <td style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{f.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  )
}

function CbsFlowView() {
  return (
    <div style={{ maxWidth: 850 }}>
      <div className="section-title" style={{ marginBottom: 16 }}>CMS ↔ CBS Integration Flow</div>
      {claimFileSpec.cbsIntegrationFlow.map((step, i) => (
        <div key={step.step} style={{ display: 'flex', gap: 16, marginBottom: 12, position: 'relative' }}>
          {i < claimFileSpec.cbsIntegrationFlow.length - 1 && <div style={{ position: 'absolute', left: 16, top: 42, width: 2, height: 'calc(100% - 10px)', background: 'var(--border-subtle)' }} />}
          <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'linear-gradient(135deg, #16a34a, #059669)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 800, color: '#fff', flexShrink: 0, zIndex: 1 }}>{step.step}</div>
          <div className="card" style={{ flex: 1, padding: '12px 16px' }}>
            <div style={{ fontWeight: 700, fontSize: 14, color: '#16a34a', marginBottom: 4 }}>{step.label}</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{step.detail}</div>
          </div>
        </div>
      ))}
      <div className="card" style={{ marginTop: 16, borderTop: '3px solid #16a34a' }}>
        <div className="section-title">🔗 System Interaction</div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, padding: '16px 0', flexWrap: 'wrap' }}>
          {[
            { sys: 'CMS', desc: 'Statement + Claim', color: '#3563d4', icon: '💳' },
            { sys: 'SFTP', desc: 'Secure Transfer', color: '#16a34a', icon: '🔐' },
            { sys: 'CBS', desc: 'Debit + Response', color: '#d97706', icon: '🏦' },
            { sys: 'GL', desc: 'Reconciliation', color: '#7c3aed', icon: '📊' },
          ].map((item, i, arr) => (
            <span key={i} className="flex items-center gap-3">
              <div style={{ textAlign: 'center' }}>
                <div style={{ width: 56, height: 56, borderRadius: '50%', background: item.color + '18', border: `2px solid ${item.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, margin: '0 auto 6px' }}>{item.icon}</div>
                <div style={{ fontWeight: 700, fontSize: 12, color: item.color }}>{item.sys}</div>
                <div style={{ fontSize: 9, color: 'var(--text-muted)' }}>{item.desc}</div>
              </div>
              {i < arr.length - 1 && <span style={{ fontSize: 20, color: 'var(--text-muted)' }}>⇄</span>}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
