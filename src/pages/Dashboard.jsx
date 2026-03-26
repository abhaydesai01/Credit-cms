import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { dashboardStats } from '../data/mockData'

export default function Dashboard() {
  const s = dashboardStats

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Credit Card Management Overview · March 2026</p>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-secondary btn-sm">Export Report</button>
          <button className="btn btn-primary btn-sm">
            <PlusIcon /> New Card
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="kpi-grid">
        <KPICard label="Total Customers" value="4,821" trend="+12.4%" up icon={<PeopleIcon />} variant="blue" />
        <KPICard label="Active Cards" value="7,304" trend="+8.7%" up icon={<CardIcon />} variant="gold" />
        <KPICard label="Pending Approvals" value="5" trend="-2 today" up={false} icon={<ClockIcon />} variant="red" />
        <KPICard label="Credit Utilisation" value="62%" trend="+3.1%" up={false} icon={<ChartIcon />} variant="green" />
      </div>

      {/* Charts Row */}
      <div className="grid-2 mb-6">
        <div className="chart-card">
          <div className="chart-card-header">
            <div>
              <div className="chart-card-title">Monthly Card Issuance</div>
              <div className="chart-card-sub">New cards issued per month</div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={s.monthlyIssuance}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
              <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border-default)', borderRadius: 8, color: 'var(--text-primary)', fontSize: 12 }}
                cursor={{ stroke: 'var(--primary-400)', strokeWidth: 1 }}
              />
              <Line type="monotone" dataKey="cards" stroke="var(--primary-300)" strokeWidth={2.5} dot={{ fill: 'var(--primary-400)', r: 4, strokeWidth: 0 }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <div className="chart-card-header">
            <div>
              <div className="chart-card-title">Card Status Breakdown</div>
              <div className="chart-card-sub">Distribution across 7,304 cards</div>
            </div>
          </div>
          <div className="flex items-center gap-4" style={{ height: 200 }}>
            <ResponsiveContainer width="55%" height={180}>
              <PieChart>
                <Pie data={s.statusBreakdown} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" strokeWidth={0}>
                  {s.statusBreakdown.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip
                  contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border-default)', borderRadius: 8, color: 'var(--text-primary)', fontSize: 12 }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-col gap-3" style={{ flex: 1 }}>
              {s.statusBreakdown.map(d => (
                <div key={d.name} className="flex items-center gap-2">
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: d.color, flexShrink: 0 }} />
                  <span className="text-sm text-secondary">{d.name}</span>
                  <span className="text-sm" style={{ marginLeft: 'auto', fontWeight: 600 }}>{d.value.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid-2">
        {/* Quick Stats */}
        <div className="card">
          <div className="section-title">Portfolio Snapshot</div>
          <div className="flex flex-col gap-3">
            {[
              { label: 'Total Credit Granted', value: '₤ 2.84B', sub: 'Across all accounts' },
              { label: 'Total Outstanding', value: '₤ 1.76B', sub: '62% utilisation rate' },
              { label: 'Primary Cards', value: '5,218', sub: '71.4% of total cards' },
              { label: 'Supplementary Cards', value: '2,086', sub: '28.6% of total cards' },
              { label: 'Average Card Limit', value: '₤ 48,500', sub: 'Per primary card' },
            ].map(item => (
              <div key={item.label} className="flex justify-between items-center" style={{ padding: '8px 0', borderBottom: '1px solid var(--border-subtle)' }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)' }}>{item.label}</div>
                  <div className="text-xs text-muted">{item.sub}</div>
                </div>
                <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--primary-200)' }}>{item.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Activity Feed */}
        <div className="card">
          <div className="section-title">Recent Activity</div>
          {s.recentActivity.map(a => (
            <div key={a.id} className="activity-item">
              <div className="activity-icon" style={{ background: a.color, color: a.iconColor, fontSize: 16 }}>
                {a.icon}
              </div>
              <div className="activity-text">
                <div className="activity-title">{a.title}</div>
                <div className="activity-sub">{a.sub}</div>
              </div>
              <div className="activity-time">{a.time}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function KPICard({ label, value, trend, up, icon, variant }) {
  return (
    <div className={`kpi-card ${variant}`}>
      <div className="kpi-top">
        <div className={`kpi-icon ${variant}`}>{icon}</div>
      </div>
      <div className="kpi-label">{label}</div>
      <div className="kpi-value">{value}</div>
      <div className={`kpi-trend ${up ? 'up' : 'down'}`}>
        {up ? '▲' : '▼'} {trend}
        <span style={{ color: 'var(--text-muted)', fontWeight: 400, marginLeft: 4 }}>vs last month</span>
      </div>
    </div>
  )
}

function PlusIcon() { return <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg> }
function PeopleIcon() { return <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg> }
function CardIcon() { return <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg> }
function ClockIcon() { return <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> }
function ChartIcon() { return <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg> }
