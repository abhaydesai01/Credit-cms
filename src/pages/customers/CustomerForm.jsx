import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

const steps = ['Identity', 'ID Documents', 'Contact', 'Review & Submit']

export default function CustomerForm() {
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState({})
  const { register, handleSubmit, formState: { errors }, getValues, trigger } = useForm()

  const stepFields = [
    ['fullNameEn', 'fullNameAr', 'dob', 'nationality', 'gender'],
    ['nationalId', 'nationalIdExpiry', 'passport', 'passportExpiry'],
    ['mobile', 'email', 'address', 'city', 'governorate'],
  ]

  const goNext = async () => {
    const fields = stepFields[currentStep]
    if (fields) {
      const valid = await trigger(fields)
      if (!valid) return
    }
    setFormData(prev => ({ ...prev, ...getValues() }))
    setCurrentStep(s => s + 1)
  }

  const onSubmit = (data) => {
    toast.success('Customer submitted for Checker approval · TXN-006')
    navigate('/customers')
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">New Customer</h1>
          <p className="page-subtitle">Maker Entry — requires Checker approval to activate</p>
        </div>
        <button className="btn btn-secondary" onClick={() => navigate('/customers')}>← Back to List</button>
      </div>

      <div className="card-elevated" style={{ padding: '28px 32px', maxWidth: 800 }}>
        {/* Stepper */}
        <div className="stepper">
          {steps.map((label, i) => (
            <div key={i} className="step" style={{ flex: i < steps.length - 1 ? 1 : 'none' }}>
              <div className="step-inner">
                <div className={`step-circle ${currentStep === i ? 'active' : ''} ${currentStep > i ? 'done' : ''}`}>
                  {currentStep > i ? <CheckIcon /> : i + 1}
                </div>
                <div className={`step-label ${currentStep === i ? 'active' : ''} ${currentStep > i ? 'done' : ''}`}>{label}</div>
              </div>
              {i < steps.length - 1 && <div className={`step-line ${currentStep > i ? 'done' : ''}`} />}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Step 0: Identity */}
          {currentStep === 0 && (
            <div>
              <div className="section-title">👤 Personal Identity</div>
              <div className="form-grid mb-4">
                <div className="form-field">
                  <label className="form-label">Full Name (English) <span className="required">*</span></label>
                  <input className={`form-input ${errors.fullNameEn ? 'error' : ''}`}
                    placeholder="e.g. Ahmed Hassan El-Sayed"
                    {...register('fullNameEn', { required: 'Required', minLength: { value: 3, message: 'Min 3 characters' } })} />
                  {errors.fullNameEn && <span className="form-error">{errors.fullNameEn.message}</span>}
                </div>
                <div className="form-field">
                  <label className="form-label">Full Name (Arabic) <span className="required">*</span></label>
                  <input className={`form-input ${errors.fullNameAr ? 'error' : ''}`} dir="rtl"
                    placeholder="أحمد حسن السيد"
                    {...register('fullNameAr', { required: 'Required' })} />
                  {errors.fullNameAr && <span className="form-error">{errors.fullNameAr.message}</span>}
                </div>
                <div className="form-field">
                  <label className="form-label">Date of Birth <span className="required">*</span></label>
                  <input type="date" className={`form-input ${errors.dob ? 'error' : ''}`}
                    {...register('dob', { required: 'Required', validate: v => new Date(v) < new Date() || 'Must be in the past' })} />
                  {errors.dob && <span className="form-error">{errors.dob.message}</span>}
                </div>
                <div className="form-field">
                  <label className="form-label">Gender <span className="required">*</span></label>
                  <div className="select-wrapper">
                    <select className={`form-select ${errors.gender ? 'error' : ''}`} {...register('gender', { required: 'Required' })}>
                      <option value="">Select gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                    </select>
                  </div>
                  {errors.gender && <span className="form-error">{errors.gender.message}</span>}
                </div>
                <div className="form-field">
                  <label className="form-label">Nationality <span className="required">*</span></label>
                  <div className="select-wrapper">
                    <select className={`form-select ${errors.nationality ? 'error' : ''}`} {...register('nationality', { required: 'Required' })}>
                      <option value="">Select nationality</option>
                      <option value="Egyptian">Egyptian</option>
                      <option value="Saudi">Saudi</option>
                      <option value="American">American</option>
                      <option value="British">British</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  {errors.nationality && <span className="form-error">{errors.nationality.message}</span>}
                </div>
              </div>
            </div>
          )}

          {/* Step 1: ID Documents */}
          {currentStep === 1 && (
            <div>
              <div className="section-title">🪪 Identity Documents</div>
              <div style={{ background: 'rgba(53,99,212,0.08)', border: '1px solid rgba(53,99,212,0.2)', borderRadius: 'var(--radius-md)', padding: '10px 14px', marginBottom: 20 }}>
                <span style={{ fontSize: 12, color: 'var(--primary-200)' }}>
                  ℹ️ National ID and Passport are enforced as <strong>unique constraints</strong>. Duplicates will be rejected by the checker.
                </span>
              </div>
              <div className="form-grid mb-4">
                <div className="form-field">
                  <label className="form-label">Egyptian National ID <span className="required">*</span></label>
                  <input className={`form-input font-mono ${errors.nationalId ? 'error' : ''}`}
                    placeholder="14-digit National ID"
                    maxLength={14}
                    {...register('nationalId', {
                      required: 'Required',
                      pattern: { value: /^\d{14}$/, message: 'Must be exactly 14 digits' },
                      validate: v => {
                        const digits = v.replace(/\D/g, '')
                        if (digits.startsWith('2') || digits.startsWith('3')) return true
                        return 'First digit must be 2 (19xx) or 3 (20xx)'
                      }
                    })} />
                  {errors.nationalId && <span className="form-error">{errors.nationalId.message}</span>}
                  <span className="form-hint">Format: CYYMMDDIIIIGGGCS (14 digits)</span>
                </div>
                <div className="form-field">
                  <label className="form-label">NID Expiry Date <span className="required">*</span></label>
                  <input type="date" className={`form-input ${errors.nationalIdExpiry ? 'error' : ''}`}
                    {...register('nationalIdExpiry', {
                      required: 'Required',
                      validate: v => new Date(v) > new Date() || 'NID must not be expired'
                    })} />
                  {errors.nationalIdExpiry && <span className="form-error">{errors.nationalIdExpiry.message}</span>}
                </div>
                <div className="form-field">
                  <label className="form-label">Passport Number</label>
                  <input className={`form-input font-mono ${errors.passport ? 'error' : ''}`}
                    placeholder="e.g. A12345678"
                    {...register('passport', {
                      pattern: { value: /^[A-Z0-9]{6,12}$/, message: 'Alphanumeric, 6–12 characters (uppercase)' }
                    })} />
                  {errors.passport && <span className="form-error">{errors.passport.message}</span>}
                  <span className="form-hint">Optional · Alphanumeric, uppercase</span>
                </div>
                <div className="form-field">
                  <label className="form-label">Passport Expiry Date</label>
                  <input type="date" className={`form-input ${errors.passportExpiry ? 'error' : ''}`}
                    {...register('passportExpiry', {
                      validate: v => !v || new Date(v) > new Date() || 'Passport must not be expired'
                    })} />
                  {errors.passportExpiry && <span className="form-error">{errors.passportExpiry.message}</span>}
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Contact */}
          {currentStep === 2 && (
            <div>
              <div className="section-title">📞 Contact Information</div>
              <div className="form-grid mb-4">
                <div className="form-field">
                  <label className="form-label">Mobile Number <span className="required">*</span></label>
                  <input className={`form-input ${errors.mobile ? 'error' : ''}`}
                    placeholder="+20 1XX XXX XXXX"
                    {...register('mobile', {
                      required: 'Required',
                      pattern: { value: /^\+20\s?1[0-9]{9}$/, message: 'Valid Egyptian mobile: +20 1XXXXXXXXX' }
                    })} />
                  {errors.mobile && <span className="form-error">{errors.mobile.message}</span>}
                </div>
                <div className="form-field">
                  <label className="form-label">Email Address</label>
                  <input type="email" className={`form-input ${errors.email ? 'error' : ''}`}
                    placeholder="email@example.com"
                    {...register('email', {
                      pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' }
                    })} />
                  {errors.email && <span className="form-error">{errors.email.message}</span>}
                </div>
                <div className="form-field form-full">
                  <label className="form-label">Address <span className="required">*</span></label>
                  <textarea className={`form-textarea ${errors.address ? 'error' : ''}`} rows={2}
                    placeholder="Street address..."
                    {...register('address', { required: 'Required' })} />
                  {errors.address && <span className="form-error">{errors.address.message}</span>}
                </div>
                <div className="form-field">
                  <label className="form-label">City <span className="required">*</span></label>
                  <div className="select-wrapper">
                    <select className={`form-select ${errors.city ? 'error' : ''}`} {...register('city', { required: 'Required' })}>
                      <option value="">Select city</option>
                      {['Cairo', 'Alexandria', 'Giza', 'Luxor', 'Aswan', 'Port Said', 'Suez', 'Mansoura', 'Tanta', 'Asyut'].map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                  {errors.city && <span className="form-error">{errors.city.message}</span>}
                </div>
                <div className="form-field">
                  <label className="form-label">Governorate <span className="required">*</span></label>
                  <div className="select-wrapper">
                    <select className={`form-select ${errors.governorate ? 'error' : ''}`} {...register('governorate', { required: 'Required' })}>
                      <option value="">Select governorate</option>
                      {['Cairo', 'Giza', 'Alexandria', 'Luxor', 'Aswan', 'Red Sea', 'South Sinai', 'Matrouh', 'New Valley', 'Beheira'].map(g => <option key={g}>{g}</option>)}
                    </select>
                  </div>
                  {errors.governorate && <span className="form-error">{errors.governorate.message}</span>}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Review */}
          {currentStep === 3 && (
            <div>
              <div className="section-title">✅ Review & Submit</div>
              <div style={{ background: 'rgba(200,150,44,0.08)', border: '1px solid rgba(200,150,44,0.25)', borderRadius: 'var(--radius-md)', padding: '12px 16px', marginBottom: 20 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--gold-300)', marginBottom: 4 }}>⚠️ Maker/Checker Workflow</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                  This record will be submitted for Checker approval. The customer will remain in <strong>Pending</strong> status until approved. Makers cannot approve their own entries.
                </div>
              </div>
              <div className="card" style={{ marginBottom: 16 }}>
                <SummaryRow label="Full Name (EN)" value={getValues('fullNameEn')} />
                <SummaryRow label="Full Name (AR)" value={getValues('fullNameAr')} dir="rtl" />
                <SummaryRow label="Date of Birth" value={getValues('dob')} />
                <SummaryRow label="Nationality" value={getValues('nationality')} />
                <SummaryRow label="National ID" value={getValues('nationalId')} mono />
                <SummaryRow label="NID Expiry" value={getValues('nationalIdExpiry')} />
                <SummaryRow label="Passport" value={getValues('passport') || '—'} mono />
                <SummaryRow label="Mobile" value={getValues('mobile')} />
                <SummaryRow label="Email" value={getValues('email') || '—'} />
                <SummaryRow label="City" value={getValues('city')} />
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-6">
            <button type="button" className="btn btn-secondary" onClick={() => currentStep === 0 ? navigate('/customers') : setCurrentStep(s => s - 1)}>
              {currentStep === 0 ? 'Cancel' : '← Back'}
            </button>
            {currentStep < steps.length - 1 ? (
              <button type="button" className="btn btn-primary" onClick={goNext}>Next →</button>
            ) : (
              <button type="submit" className="btn btn-success">
                <SendIcon /> Submit for Approval
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}

function SummaryRow({ label, value, mono, dir }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border-subtle)', fontSize: 13 }}>
      <span style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>{label}</span>
      <span style={{ fontWeight: 600, fontFamily: mono ? 'JetBrains Mono, monospace' : undefined, direction: dir }} className="text-primary">{value}</span>
    </div>
  )
}

function CheckIcon() { return <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg> }
function SendIcon() { return <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg> }
