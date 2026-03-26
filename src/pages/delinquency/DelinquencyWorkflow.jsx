import { useState } from 'react'
import { collectionWorkflow, ageingReport, workedExample, delinquencyLevels } from '../../data/delinquencyData'
import { DelinqModuleNav } from './DelinquencyConfig'

export default function DelinquencyWorkflow() {
  const [activeTab, setActiveTab] = useState('collection')

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Collection Workflow & Reporting</h1>
          <p className="page-subtitle">4-phase collection pipeline · Ageing analysis · Roll rates · Worked customer journey</p>
        </div>
      </div>
      <DelinqModuleNav active="workflow" />

      <div style={{ display: 'flex', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', overflow: 'hidden', width: 'fit-content', marginBottom: 24 }}>
        {[['collection','📞 Collection Workflow'],['ageing','📊 Ageing Report'],['journey','🗺️ Customer Journey']].map(([v,l]) => (
          <button key={v} onClick={() => setActiveTab(v)} style={{ padding: '8px 16px', fontSize: 12, fontWeight: 700, cursor: 'pointer', border: 'none', transition: 'all 0.15s', background: activeTab === v ? 'linear-gradient(135deg, #dc2626, #991b1b)' : 'var(--bg-base)', color: activeTab === v ? '#fff' : 'var(--text-secondary)' }}>{l}</button>
        ))}
      </div>

      {/* ── COLLECTION WORKFLOW ── */}
      {activeTab === 'collection' && (
        <div style={{ maxWidth: 900 }}>
          {collectionWorkflow.map((phase, i) => (
            <div key={phase.phase} style={{ display: 'flex', gap: 16, marginBottom: 14, position: 'relative' }}>
              {i < collectionWorkflow.length - 1 && <div style={{ position: 'absolute', left: 22, top: 52, width: 2, height: 'calc(100% - 14px)', background: 'var(--border-subtle)' }} />}
              <div style={{ width: 44, height: 44, borderRadius: '50%', background: phase.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0, zIndex: 1, boxShadow: `0 0 0 3px ${phase.color}33` }}>{phase.icon}</div>
              <div className="card" style={{ flex: 1, borderLeft: `3px solid ${phase.color}` }}>
                <div className="flex justify-between items-start" style={{ marginBottom: 6 }}>
                  <div>
                    <span style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: 'var(--text-muted)', marginRight: 8 }}>Phase {phase.phase}</span>
                    <span style={{ fontWeight: 700, fontSize: 15, color: phase.color }}>{phase.name}</span>
                  </div>
                  <span style={{ background: phase.color + '20', color: phase.color, padding: '2px 8px', borderRadius: 'var(--radius-full)', fontSize: 10, fontWeight: 700 }}>{phase.dpdRange} DPD</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginBottom: 10 }}>
                  {phase.actions.map((a, j) => (
                    <div key={j} style={{ display: 'flex', gap: 6, fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                      <span style={{ color: phase.color, flexShrink: 0 }}>•</span><span>{a}</span>
                    </div>
                  ))}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  <div style={{ background: 'var(--bg-base)', borderRadius: 'var(--radius-sm)', padding: '6px 10px' }}>
                    <div style={{ fontSize: 9, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Escalation</div>
                    <div style={{ fontSize: 11, color: '#f87171', fontWeight: 600 }}>{phase.escalation}</div>
                  </div>
                  <div style={{ background: 'var(--bg-base)', borderRadius: 'var(--radius-sm)', padding: '6px 10px' }}>
                    <div style={{ fontSize: 9, color: 'var(--text-muted)', textTransform: 'uppercase' }}>SLA</div>
                    <div style={{ fontSize: 11, color: '#4ade80', fontWeight: 600 }}>{phase.sla}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── AGEING REPORT ── */}
      {activeTab === 'ageing' && (
        <div>
          {/* Portfolio KPIs */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 20 }}>
            {[
              { label: 'Snapshot Date', value: ageingReport.snapshotDate, color: '#3563d4', icon: '📅' },
              { label: 'Total Accounts', value: ageingReport.totalPortfolio.accounts.toLocaleString(), color: '#16a34a', icon: '📋' },
              { label: 'Total Outstanding', value: `₤${(ageingReport.totalPortfolio.outstanding / 1e6).toFixed(0)}M`, color: '#d97706', icon: '💰' },
              { label: 'Delinquent %', value: `${(100 - ageingReport.buckets[0].pct).toFixed(1)}%`, color: '#dc2626', icon: '⚠️' },
            ].map(k => (
              <div key={k.label} className="card" style={{ borderLeft: `4px solid ${k.color}` }}>
                <div className="flex items-center gap-2">
                  <span style={{ fontSize: 20 }}>{k.icon}</span>
                  <div>
                    <div style={{ fontSize: 18, fontWeight: 800, color: k.color, fontFamily: 'JetBrains Mono' }}>{k.value}</div>
                    <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{k.label}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
            {/* Ageing buckets table */}
            <div className="table-container">
              <div className="table-toolbar"><span className="table-title">Delinquency Ageing Analysis</span></div>
              <div className="table-scroll">
                <table>
                  <thead><tr><th>Bucket</th><th>Accounts</th><th>Outstanding</th><th>%</th><th>Provision</th></tr></thead>
                  <tbody>
                    {ageingReport.buckets.map(b => (
                      <tr key={b.bucket}>
                        <td><span style={{ background: b.color + '20', color: b.color, padding: '2px 8px', borderRadius: 'var(--radius-full)', fontSize: 10, fontWeight: 700 }}>{b.bucket}</span></td>
                        <td style={{ fontFamily: 'JetBrains Mono' }}>{b.accounts.toLocaleString()}</td>
                        <td style={{ fontFamily: 'JetBrains Mono', fontWeight: 600 }}>₤{(b.outstanding / 1e6).toFixed(1)}M</td>
                        <td style={{ fontFamily: 'JetBrains Mono', fontWeight: 700, color: b.color }}>{b.pct}%</td>
                        <td style={{ fontFamily: 'JetBrains Mono', color: b.provision ? '#f87171' : 'var(--text-muted)' }}>₤{(b.provision / 1e6).toFixed(2)}M</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Visual bar chart */}
            <div className="card">
              <div className="section-title">📊 Portfolio Distribution</div>
              {ageingReport.buckets.map(b => (
                <div key={b.bucket} style={{ marginBottom: 10 }}>
                  <div className="flex justify-between" style={{ fontSize: 11, marginBottom: 3 }}>
                    <span style={{ color: b.color, fontWeight: 700 }}>{b.bucket}</span>
                    <span style={{ fontFamily: 'JetBrains Mono', color: 'var(--text-secondary)' }}>{b.pct}% ({b.accounts.toLocaleString()} accts)</span>
                  </div>
                  <div style={{ height: 16, background: 'var(--bg-base)', borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${b.pct}%`, background: b.color, borderRadius: 'var(--radius-sm)', transition: 'width 0.3s' }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Roll rates */}
          <div className="table-container">
            <div className="table-toolbar"><span className="table-title">Roll Rate Analysis — Month-over-Month Migration</span></div>
            <div className="table-scroll">
              <table>
                <thead><tr><th>Migration</th><th>Rate</th><th>Trend</th></tr></thead>
                <tbody>
                  {ageingReport.rollRates.map(r => (
                    <tr key={r.from}>
                      <td style={{ fontWeight: 600, fontSize: 12 }}>{r.from}</td>
                      <td style={{ fontFamily: 'JetBrains Mono', fontWeight: 700, fontSize: 14, color: r.from.includes('Current') ? '#4ade80' : '#f87171' }}>{r.rate}</td>
                      <td><span style={{ fontSize: 11, fontWeight: 700, color: r.trend === 'increasing' ? '#f87171' : r.trend === 'decreasing' ? '#4ade80' : 'var(--text-muted)' }}>
                        {r.trend === 'increasing' ? '📈 Increasing' : r.trend === 'decreasing' ? '📉 Decreasing' : '➡️ Stable'}
                      </span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ── WORKED CUSTOMER JOURNEY ── */}
      {activeTab === 'journey' && (
        <div>
          {/* Customer header */}
          <div className="card" style={{ borderLeft: '4px solid #dc2626', marginBottom: 20 }}>
            <div className="flex items-center gap-3" style={{ marginBottom: 10 }}>
              <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'linear-gradient(135deg, #dc2626, #991b1b)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, color: '#fff', fontWeight: 800 }}>AH</div>
              <div>
                <div style={{ fontSize: 18, fontWeight: 700 }}>{workedExample.customer.name}</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{workedExample.customer.cardProduct} · Limit: ₤{workedExample.customer.creditLimit.toLocaleString()} · {workedExample.customer.accountRef}</div>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 8 }}>
              {[
                ['Total Penalties', `₤${workedExample.summary.totalPenalties.toLocaleString()}`, '#f87171'],
                ['Total Late Fees', `₤${workedExample.summary.totalLateFees}`, '#d97706'],
                ['Interest Accrued', `₤${workedExample.summary.totalInterestAccrued.toLocaleString()}`, '#ea580c'],
                ['Final Balance', `₤${workedExample.summary.finalOutstanding.toLocaleString()}`, '#dc2626'],
                ['Months to CO', workedExample.summary.monthsToChargeOff, '#7f1d1d'],
              ].map(([k,v,c]) => (
                <div key={k} style={{ background: 'var(--bg-base)', borderRadius: 'var(--radius-md)', padding: '8px 10px', textAlign: 'center' }}>
                  <div style={{ fontSize: 9, color: 'var(--text-muted)', textTransform: 'uppercase' }}>{k}</div>
                  <div style={{ fontSize: 16, fontWeight: 800, color: c, fontFamily: 'JetBrains Mono' }}>{v}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline */}
          {workedExample.timeline.map((month, i) => (
            <div key={month.month} style={{ display: 'flex', gap: 16, marginBottom: 10, position: 'relative' }}>
              {i < workedExample.timeline.length - 1 && <div style={{ position: 'absolute', left: 22, top: 50, width: 2, height: 'calc(100% - 12px)', background: 'var(--border-subtle)' }} />}
              <div style={{ width: 44, height: 44, borderRadius: '50%', background: month.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 800, color: '#fff', flexShrink: 0, zIndex: 1, boxShadow: `0 0 0 3px ${month.color}33` }}>L{month.level}</div>
              <div className="card" style={{ flex: 1, borderLeft: `3px solid ${month.color}`, padding: '10px 14px' }}>
                <div className="flex justify-between items-start" style={{ marginBottom: 6 }}>
                  <div>
                    <span style={{ fontWeight: 700, fontSize: 14, color: month.color }}>{month.month}</span>
                    {month.statusChange && <span style={{ fontSize: 10, color: '#f87171', marginLeft: 8, fontWeight: 700 }}>⚡ {month.statusChange}</span>}
                  </div>
                  <span style={{ fontFamily: 'JetBrains Mono', fontSize: 12, fontWeight: 700, color: month.color }}>{month.dpd} DPD</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6, marginBottom: 8 }}>
                  {[
                    ['Outstanding', `₤${month.outstanding.toLocaleString()}`],
                    ['Min Due', month.minDue ? `₤${month.minDue.toLocaleString()}` : '—'],
                    ['Payment', month.paymentMade ? `₤${month.paymentMade.toLocaleString()}` : '₤0'],
                    ['On Time', month.onTime ? '✅ Yes' : '❌ No'],
                  ].map(([k,v]) => (
                    <div key={k} style={{ background: 'var(--bg-base)', borderRadius: 'var(--radius-sm)', padding: '4px 6px', fontSize: 10 }}>
                      <div style={{ color: 'var(--text-muted)', textTransform: 'uppercase' }}>{k}</div>
                      <div style={{ fontWeight: 700, fontSize: 11, fontFamily: 'JetBrains Mono' }}>{v}</div>
                    </div>
                  ))}
                </div>
                {(month.penalty > 0 || month.lateFee > 0) && (
                  <div className="flex gap-3" style={{ marginBottom: 6 }}>
                    {month.penalty > 0 && <span style={{ background: '#dc262622', color: '#f87171', padding: '2px 8px', borderRadius: 'var(--radius-full)', fontSize: 10, fontWeight: 700 }}>Penalty: ₤{month.penalty}</span>}
                    {month.lateFee > 0 && <span style={{ background: '#d9770622', color: '#d97706', padding: '2px 8px', borderRadius: 'var(--radius-full)', fontSize: 10, fontWeight: 700 }}>Late Fee: ₤{month.lateFee}</span>}
                  </div>
                )}
                <div style={{ fontSize: 11, color: 'var(--text-muted)', padding: '4px 8px', background: month.collectionAction !== 'None' ? month.color + '08' : 'var(--bg-base)', borderRadius: 'var(--radius-sm)', marginBottom: 4 }}>
                  <strong style={{ color: month.color }}>Collection:</strong> {month.collectionAction}
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{month.note}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
