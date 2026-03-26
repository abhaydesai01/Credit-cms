import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

export default function AccountForm() {
  const navigate = useNavigate()
  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">New Account</h1>
          <p className="page-subtitle">Maker Entry — requires Checker approval</p>
        </div>
        <button className="btn btn-secondary" onClick={() => navigate('/accounts')}>← Back to List</button>
      </div>
      <div className="card-elevated" style={{ padding: 28, maxWidth: 700 }}>
        <div className="form-grid">
          <div className="form-field">
            <label className="form-label">Customer <span className="required">*</span></label>
            <input className="form-input" placeholder="Search customer by NID / name..." />
          </div>
          <div className="form-field">
            <label className="form-label">Account Type <span className="required">*</span></label>
            <div className="select-wrapper">
              <select className="form-select">
                <option>Classic</option><option>Gold</option><option>Platinum</option><option>Business</option>
              </select>
            </div>
          </div>
          <div className="form-field">
            <label className="form-label">Currency <span className="required">*</span></label>
            <div className="select-wrapper">
              <select className="form-select">
                <option>EGP</option><option>USD</option><option>EUR</option>
              </select>
            </div>
          </div>
          <div className="form-field">
            <label className="form-label">Credit Limit (EGP) <span className="required">*</span></label>
            <input type="number" className="form-input" placeholder="e.g. 50000" />
          </div>
          <div className="form-field">
            <label className="form-label">Statement Day</label>
            <input type="number" className="form-input" placeholder="1–28" min={1} max={28} defaultValue={5} />
          </div>
          <div className="form-field">
            <label className="form-label">Billing Cycle (days)</label>
            <input type="number" className="form-input" defaultValue={30} />
          </div>
        </div>
        <div className="flex justify-between mt-6">
          <button className="btn btn-secondary" onClick={() => navigate('/accounts')}>Cancel</button>
          <button className="btn btn-primary" onClick={() => { toast.success('Account submitted for Checker approval'); navigate('/accounts') }}>
            Submit for Approval
          </button>
        </div>
      </div>
    </div>
  )
}
