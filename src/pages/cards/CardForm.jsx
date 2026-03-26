import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { mockAccounts, mockCards } from '../../data/mockData'

export default function CardForm() {
  const navigate = useNavigate()
  const { register, watch, handleSubmit, formState: { errors } } = useForm({ defaultValues: { cardType: 'Primary', cardLimit: 50000, suppLimit: 20000 } })
  const cardType = watch('cardType')
  const cardLimit = watch('cardLimit') || 0
  const suppLimit = watch('suppLimit') || 0
  const maxSuppAllowed = Math.floor(cardLimit * 0.5)

  const onSubmit = () => {
    toast.success('Card issuance submitted for Checker approval · TXN-007')
    navigate('/cards')
  }

  // Aggregate limit helper
  const selectedAccount = mockAccounts[0]
  const currentUsedOnAccount = mockCards.filter(c => c.accountId === selectedAccount?.id).reduce((sum, c) => sum + c.cardLimit, 0)
  const remainingLimit = (selectedAccount?.creditLimit || 0) - currentUsedOnAccount

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Issue New Card</h1>
          <p className="page-subtitle">Maker Entry — requires Checker approval</p>
        </div>
        <button className="btn btn-secondary" onClick={() => navigate('/cards')}>← Back to List</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20 }}>
        <div className="card-elevated" style={{ padding: 28 }}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="section-title">💳 Card Details</div>
            <div className="form-grid mb-4">
              <div className="form-field">
                <label className="form-label">Link to Account <span className="required">*</span></label>
                <div className="select-wrapper">
                  <select className="form-select" {...register('accountId', { required: true })}>
                    {mockAccounts.map(a => <option key={a.id} value={a.id}>{a.accountNumber} – {a.customerName} ({a.type})</option>)}
                  </select>
                </div>
              </div>
              <div className="form-field">
                <label className="form-label">Card Type <span className="required">*</span></label>
                <div className="select-wrapper">
                  <select className="form-select" {...register('cardType')}>
                    <option value="Primary">Primary</option>
                    <option value="Supplementary">Supplementary</option>
                  </select>
                </div>
              </div>
              {cardType === 'Supplementary' && (
                <div className="form-field">
                  <label className="form-label">Primary Card <span className="required">*</span></label>
                  <div className="select-wrapper">
                    <select className="form-select" {...register('primaryCardId')}>
                      {mockCards.filter(c => c.cardType === 'Primary').map(c => <option key={c.id} value={c.id}>{c.cardNumber} – {c.customerName}</option>)}
                    </select>
                  </div>
                </div>
              )}
              <div className="form-field">
                <label className="form-label">Emboss Name <span className="required">*</span></label>
                <input className="form-input font-mono" placeholder="e.g. AHMED H ELSAYED"
                  {...register('embossName', { required: 'Required', pattern: { value: /^[A-Z\s]{3,26}$/, message: 'Uppercase letters only, 3–26 chars' } })} />
                {errors.embossName && <span className="form-error">{errors.embossName.message}</span>}
                <span className="form-hint">Uppercase letters only, as it will appear on the card</span>
              </div>
              <div className="form-field">
                <label className="form-label">
                  {cardType === 'Primary' ? 'Primary Card Limit (EGP)' : 'Supplementary Limit (EGP)'}
                  <span className="required">*</span>
                </label>
                <input type="number" className="form-input"
                  {...register(cardType === 'Primary' ? 'cardLimit' : 'suppLimit', { required: true, min: cardType === 'Supplementary' ? 500 : 1000 })} />
                {cardType === 'Supplementary' && suppLimit > maxSuppAllowed && (
                  <span className="form-error">Exceeds 50% of primary limit (max ₤{maxSuppAllowed.toLocaleString()})</span>
                )}
              </div>
              <div className="form-field">
                <label className="form-label">Network</label>
                <div className="select-wrapper">
                  <select className="form-select" {...register('network')}>
                    <option>Visa</option><option>Mastercard</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="flex justify-between mt-6">
              <button type="button" className="btn btn-secondary" onClick={() => navigate('/cards')}>Cancel</button>
              <button type="submit" className="btn btn-primary">Submit for Approval</button>
            </div>
          </form>
        </div>

        {/* Real-time Limit Aggregation Panel */}
        <div className="card">
          <div className="section-title">📊 Real-Time Limit Aggregation</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <LimitRow label="Account Total Limit" value={selectedAccount?.creditLimit || 0} color="var(--primary-200)" />
            <LimitRow label="Currently Allocated" value={currentUsedOnAccount} color="var(--gold-300)" />
            <LimitRow label="Remaining Available" value={remainingLimit} color="#4ade80" />
            <div className="divider" />
            {cardType === 'Primary' && <LimitRow label="This Card (Primary)" value={Number(cardLimit)} color="var(--text-primary)" />}
            {cardType === 'Supplementary' && <LimitRow label="This Card (Supp.)" value={Number(suppLimit)} color="var(--text-primary)" />}
            {cardType === 'Supplementary' && (
              <div style={{ background: maxSuppAllowed >= suppLimit ? 'rgba(21,128,61,0.08)' : 'rgba(185,28,28,0.08)', border: `1px solid ${maxSuppAllowed >= suppLimit ? 'rgba(21,128,61,0.25)' : 'rgba(185,28,28,0.3)'}`, borderRadius: 'var(--radius-md)', padding: '8px 12px' }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: maxSuppAllowed >= suppLimit ? '#4ade80' : '#f87171' }}>
                  Supp. limit rule: ≤50% of primary
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>Max allowed: ₤{maxSuppAllowed.toLocaleString()}</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function LimitRow({ label, value, color }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
      <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
      <span style={{ fontWeight: 700, color }}>{value.toLocaleString()} EGP</span>
    </div>
  )
}
