import { useLocation } from 'react-router-dom'

const breadcrumbMap = {
  '/dashboard': [{ label: 'Dashboard' }],
  '/customers': [{ label: 'Customers' }],
  '/customers/new': [{ label: 'Customers', to: '/customers' }, { label: 'New Customer' }],
  '/accounts': [{ label: 'Accounts' }],
  '/accounts/new': [{ label: 'Accounts', to: '/accounts' }, { label: 'New Account' }],
  '/cards': [{ label: 'Cards' }],
  '/cards/new': [{ label: 'Cards', to: '/cards' }, { label: 'New Card' }],
  '/maker-checker': [{ label: 'Maker / Checker' }],
}

export default function Header({ collapsed }) {
  const { pathname } = useLocation()
  const crumbs = breadcrumbMap[pathname] || [{ label: 'Credit CMS' }]

  return (
    <header className={`header ${collapsed ? 'sidebar-collapsed' : ''}`}>
      <div className="header-breadcrumb">
        <HomeIcon />
        {crumbs.map((c, i) => (
          <span key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span className="crumb-sep">/</span>
            <span className={i === crumbs.length - 1 ? 'crumb-active' : ''}>{c.label}</span>
          </span>
        ))}
      </div>

      <div className="header-actions">
        <button className="header-btn" title="Search">
          <SearchIcon />
        </button>
        <button className="header-btn" title="Notifications">
          <BellIcon />
          <span className="header-btn-dot"></span>
        </button>
        <div className="header-user">
          <div className="header-avatar">CM</div>
          <div className="header-user-info">
            <span>Checker Mohamed</span>
            <span>Checker · Operations</span>
          </div>
        </div>
      </div>
    </header>
  )
}

function HomeIcon() {
  return (
    <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
      <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z"/>
      <path d="M9 21V12h6v9"/>
    </svg>
  )
}
function SearchIcon() {
  return (
    <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
      <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
    </svg>
  )
}
function BellIcon() {
  return (
    <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>
    </svg>
  )
}
