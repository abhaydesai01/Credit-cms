// ── INTEREST RATE CONFIGURATION ───────────────────────────────────────
// Per-product × per-balance-component rates and method settings

export const interestRateConfig = [
  {
    product: 'Visa Classic Unsecure',
    productCode: 'VISA_CLASSIC_UNSEC',
    color: '#3563d4',
    annualRate: 36,
    components: {
      PURCHASE: {
        label: 'Purchase Interest',
        annualRate: 36,
        compoundingMethod: 'Daily',
        interestStartRule: 'NEXT_CYCLE_START', // Product A behaviour
        gracePeriodDays: 25,
        gracePeriodBasis: 'STATEMENT_DATE',
        waiverCondition: 'FULL_PAYMENT_BY_DUE_DATE',
        waiverDueDateOffset: 25, // days after statement date
        partialPaymentBehaviour: 'CHARGE_ON_REMAINING',
        interestOnInterest: false,
        glCode: '7010',
      },
      CASH_ADVANCE: {
        label: 'Cash Advance Interest',
        annualRate: 42,
        compoundingMethod: 'Daily',
        interestStartRule: 'TRANSACTION_DATE', // From day 1, no grace
        gracePeriodDays: 0,
        gracePeriodBasis: null,
        waiverCondition: 'NONE',
        partialPaymentBehaviour: 'CHARGE_ON_REMAINING',
        interestOnInterest: false,
        glCode: '7011',
      },
      INSTALMENT: {
        label: 'Instalment Plan Interest',
        annualRate: 24,
        compoundingMethod: 'Monthly',
        interestStartRule: 'TRANSACTION_DATE',
        gracePeriodDays: 0,
        gracePeriodBasis: null,
        waiverCondition: 'NONE',
        partialPaymentBehaviour: 'CHARGE_ON_OUTSTANDING_PLAN',
        interestOnInterest: false,
        glCode: '7012',
      },
    },
  },
  {
    product: 'Visa Gold Secure',
    productCode: 'VISA_GOLD_SEC',
    color: '#d97706',
    annualRate: 33,
    components: {
      PURCHASE: {
        label: 'Purchase Interest',
        annualRate: 33,
        compoundingMethod: 'Daily',
        interestStartRule: 'NEXT_CYCLE_START',
        gracePeriodDays: 25,
        gracePeriodBasis: 'STATEMENT_DATE',
        waiverCondition: 'FULL_PAYMENT_BY_DUE_DATE',
        waiverDueDateOffset: 25,
        partialPaymentBehaviour: 'CHARGE_ON_REMAINING',
        interestOnInterest: false,
        glCode: '7010',
      },
      CASH_ADVANCE: {
        label: 'Cash Advance Interest',
        annualRate: 39,
        compoundingMethod: 'Daily',
        interestStartRule: 'TRANSACTION_DATE',
        gracePeriodDays: 0,
        gracePeriodBasis: null,
        waiverCondition: 'NONE',
        partialPaymentBehaviour: 'CHARGE_ON_REMAINING',
        interestOnInterest: false,
        glCode: '7011',
      },
      INSTALMENT: {
        label: 'Instalment Plan Interest',
        annualRate: 22,
        compoundingMethod: 'Monthly',
        interestStartRule: 'TRANSACTION_DATE',
        gracePeriodDays: 0,
        gracePeriodBasis: null,
        waiverCondition: 'NONE',
        partialPaymentBehaviour: 'CHARGE_ON_OUTSTANDING_PLAN',
        interestOnInterest: false,
        glCode: '7012',
      },
    },
  },
  {
    product: 'Visa Platinum Secure',
    productCode: 'VISA_PLAT_SEC',
    color: '#7c3aed',
    annualRate: 30,
    components: {
      PURCHASE: {
        label: 'Purchase Interest',
        annualRate: 30,
        compoundingMethod: 'Daily',
        interestStartRule: 'PURCHASE_DATE', // Product B behaviour
        gracePeriodDays: 30,
        gracePeriodBasis: 'STATEMENT_DATE',
        waiverCondition: 'FULL_PAYMENT_BY_DUE_DATE',
        waiverDueDateOffset: 30,
        partialPaymentBehaviour: 'CHARGE_ON_REMAINING',
        interestOnInterest: false,
        glCode: '7010',
      },
      CASH_ADVANCE: {
        label: 'Cash Advance Interest',
        annualRate: 36,
        compoundingMethod: 'Daily',
        interestStartRule: 'TRANSACTION_DATE',
        gracePeriodDays: 0,
        gracePeriodBasis: null,
        waiverCondition: 'NONE',
        partialPaymentBehaviour: 'CHARGE_ON_REMAINING',
        interestOnInterest: false,
        glCode: '7011',
      },
      INSTALMENT: {
        label: 'Instalment Plan Interest',
        annualRate: 20,
        compoundingMethod: 'Monthly',
        interestStartRule: 'TRANSACTION_DATE',
        gracePeriodDays: 0,
        gracePeriodBasis: null,
        waiverCondition: 'NONE',
        partialPaymentBehaviour: 'CHARGE_ON_OUTSTANDING_PLAN',
        interestOnInterest: false,
        glCode: '7012',
      },
    },
  },
  {
    product: 'Mastercard Gold Unsecure',
    productCode: 'MC_GOLD_UNSEC',
    color: '#ea580c',
    annualRate: 33,
    components: {
      PURCHASE: {
        label: 'Purchase Interest',
        annualRate: 33,
        compoundingMethod: 'Daily',
        interestStartRule: 'NEXT_CYCLE_START',
        gracePeriodDays: 25,
        gracePeriodBasis: 'STATEMENT_DATE',
        waiverCondition: 'FULL_PAYMENT_BY_DUE_DATE',
        waiverDueDateOffset: 25,
        partialPaymentBehaviour: 'CHARGE_ON_REMAINING',
        interestOnInterest: false,
        glCode: '7010',
      },
      CASH_ADVANCE: {
        label: 'Cash Advance Interest',
        annualRate: 39,
        compoundingMethod: 'Daily',
        interestStartRule: 'TRANSACTION_DATE',
        gracePeriodDays: 0,
        gracePeriodBasis: null,
        waiverCondition: 'NONE',
        partialPaymentBehaviour: 'CHARGE_ON_REMAINING',
        interestOnInterest: false,
        glCode: '7011',
      },
      INSTALMENT: {
        label: 'Instalment Plan Interest',
        annualRate: 22,
        compoundingMethod: 'Monthly',
        interestStartRule: 'TRANSACTION_DATE',
        gracePeriodDays: 0,
        waiverCondition: 'NONE',
        partialPaymentBehaviour: 'CHARGE_ON_OUTSTANDING_PLAN',
        interestOnInterest: false,
        glCode: '7012',
      },
    },
  },
  {
    product: 'Mastercard World Elite Secure',
    productCode: 'MC_WORLD_ELITE',
    color: '#0284c7',
    annualRate: 27,
    components: {
      PURCHASE: {
        label: 'Purchase Interest',
        annualRate: 27,
        compoundingMethod: 'Daily',
        interestStartRule: 'PURCHASE_DATE',
        gracePeriodDays: 30,
        gracePeriodBasis: 'STATEMENT_DATE',
        waiverCondition: 'FULL_PAYMENT_BY_DUE_DATE',
        waiverDueDateOffset: 30,
        partialPaymentBehaviour: 'CHARGE_ON_REMAINING',
        interestOnInterest: false,
        glCode: '7010',
      },
      CASH_ADVANCE: {
        label: 'Cash Advance Interest',
        annualRate: 33,
        compoundingMethod: 'Daily',
        interestStartRule: 'TRANSACTION_DATE',
        gracePeriodDays: 0,
        gracePeriodBasis: null,
        waiverCondition: 'NONE',
        partialPaymentBehaviour: 'CHARGE_ON_REMAINING',
        interestOnInterest: false,
        glCode: '7011',
      },
      INSTALMENT: {
        label: 'Instalment Plan Interest',
        annualRate: 18,
        compoundingMethod: 'Monthly',
        interestStartRule: 'TRANSACTION_DATE',
        gracePeriodDays: 0,
        waiverCondition: 'NONE',
        partialPaymentBehaviour: 'CHARGE_ON_OUTSTANDING_PLAN',
        interestOnInterest: false,
        glCode: '7012',
      },
    },
  },
]

// ── WORKED EXAMPLES ───────────────────────────────────────────────────
export const workedExamples = [
  {
    id: 'WE-CASH',
    title: 'Cash Advance Interest',
    subtitle: 'Applies to ALL products — no grace, from transaction date',
    color: '#dc2626',
    icon: '💵',
    scenario: {
      product: 'Visa Classic Unsecure',
      annualRate: 42,
      principal: 5000,
      txDate: '2026-03-01',
      statementDate: '2026-03-31',
      paymentDate: '2026-04-25',
      paidInFull: false,
    },
    steps: [
      { label: 'Transaction Date', value: '01 Mar 2026', note: 'Interest starts immediately — no grace period' },
      { label: 'Annual Rate', value: '42%', note: 'Cash advance rate (higher than purchase rate)' },
      { label: 'Daily Rate', value: '42% ÷ 365 = 0.11507%', note: 'Simple daily rate' },
      { label: 'Period', value: 'Mar 01 → Mar 31 = 30 days', note: 'From transaction date to statement cut' },
      { label: 'Interest (Phase 1)', value: '₤5,000 × 0.11507% × 30 = ₤172.60', note: 'Posted at statement cut (Mar 31)' },
      { label: 'Unpaid Balance', value: '₤5,000 (no payment by due date)', note: 'Customer did not pay — interest continues' },
      { label: 'Period (Phase 2)', value: 'Apr 01 → Apr 25 = 25 days', note: 'Next cycle accrual on remaining principal + compounded interest' },
      { label: 'Interest (Phase 2)', value: '₤5,172.60 × 0.11507% × 25 = ₤148.75', note: 'Runs on compounded balance' },
      { label: 'Total Interest', value: '₤172.60 + ₤148.75 = ₤321.35', note: 'Posted at Apr 30 statement cut' },
    ],
    formula: 'I = P × (R / 365) × D',
    variables: { I: 'Interest charge', P: 'Principal outstanding', R: 'Annual rate (decimal)', D: 'Days in accrual period' },
    waiverLogic: 'NOT APPLICABLE — cash advance interest is never waived regardless of payment behaviour.',
  },
  {
    id: 'WE-PROD-A',
    title: 'Purchase Interest — Product A (NEXT_CYCLE_START)',
    subtitle: 'Visa Classic / Gold / MC Gold — interest starts at next cycle, waived on full payment',
    color: '#3563d4',
    icon: '🛒',
    scenario: {
      product: 'Visa Classic Unsecure',
      annualRate: 36,
      principal: 10000,
      txDate: '2026-03-10',
      statementDate: '2026-03-31',
      dueDate: '2026-04-25',
      paymentDate: '2026-04-25',
      paidAmount: 10000,
    },
    steps: [
      { label: 'Transaction Date', value: '10 Mar 2026', note: 'Purchase made — no interest accrues yet (grace applies)' },
      { label: 'Statement Cut', value: '31 Mar 2026', note: 'Statement generated; ₤10,000 billed' },
      { label: 'Due Date', value: '25 Apr 2026', note: '25-day grace window from statement date' },
      { label: 'Full Payment', value: '₤10,000 on 25 Apr 2026', note: 'Paid in full by due date' },
      { label: 'Interest', value: '₤0.00 — WAIVED', note: 'Full payment by due date → grace waiver applied' },
    ],
    scenarioB: {
      paidAmount: 2000,
      paymentDate: '2026-04-25',
      note: 'Partial payment scenario — ₤8,000 remains',
    },
    stepsB: [
      { label: 'Transaction Date', value: '10 Mar 2026', note: 'Purchase — no interest yet' },
      { label: 'Statement Cut', value: '31 Mar 2026', note: '₤10,000 billed' },
      { label: 'Partial Payment', value: '₤2,000 on 25 Apr 2026', note: 'Only partial paid — WAIVER FAILS' },
      { label: 'Interest Start', value: '01 Apr 2026 (next cycle start)', note: 'Retroactive from next cycle start date' },
      { label: 'Days', value: '01 Apr → 30 Apr = 30 days', note: 'System calculates from cycle start' },
      { label: 'Daily Rate', value: '36% ÷ 365 = 0.09863%', note: '' },
      { label: 'Interest on ₤10,000', value: '₤10,000 × 0.09863% × 30 = ₤295.89', note: 'Interest on FULL billed amount, not just remaining' },
      { label: 'Next Statement', value: 'Interest ₤295.89 posted at Apr 30 cut', note: '' },
    ],
    formula: 'IF full_payment_by_due_date → I = 0  ELSE  I = P_full × (R / 365) × D_from_next_cycle',
    variables: { 'P_full': 'Full billed amount at statement', R: 'Annual rate (decimal)', D_from_next_cycle: 'Days from next cycle start to calculation date' },
    waiverLogic: 'FULL_PAYMENT_BY_DUE_DATE: If total statement balance paid by due date, zero interest for that cycle. Partial payment triggers interest on the FULL billed amount (not just unpaid portion).',
  },
  {
    id: 'WE-PROD-B',
    title: 'Purchase Interest — Product B (PURCHASE_DATE)',
    subtitle: 'Visa Platinum / MC World Elite — interest accrues from purchase date, waived on full payment',
    color: '#7c3aed',
    icon: '💳',
    scenario: {
      product: 'Visa Platinum Secure',
      annualRate: 30,
      principal: 10000,
      txDate: '2026-03-10',
      statementDate: '2026-03-31',
      dueDate: '2026-04-30',
      paymentDate: '2026-04-30',
      paidAmount: 10000,
    },
    steps: [
      { label: 'Transaction Date', value: '10 Mar 2026', note: 'Interest accrues in shadow from this date (not posted yet)' },
      { label: 'Statement Cut', value: '31 Mar 2026', note: 'Statement generated; ₤10,000 billed' },
      { label: 'Due Date', value: '30 Apr 2026', note: '30-day grace window from statement date' },
      { label: 'Full Payment', value: '₤10,000 on 30 Apr 2026', note: 'Paid in full by due date' },
      { label: 'Interest', value: '₤0.00 — WAIVED', note: 'Full payment → shadow-accrued interest written off' },
    ],
    stepsB: [
      { label: 'Transaction Date', value: '10 Mar 2026', note: 'Shadow accrual starts from here' },
      { label: 'Statement Cut', value: '31 Mar 2026', note: '₤10,000 billed' },
      { label: 'Partial Payment', value: '₤2,000 on 30 Apr 2026', note: 'Partial — waiver denied' },
      { label: 'Interest Start', value: '10 Mar 2026 (transaction date)', note: 'Unlike Product A, starts from purchase date' },
      { label: 'Phase 1: Mar 10 → Mar 31', value: '21 days', note: '' },
      { label: 'Interest Phase 1', value: '₤10,000 × (30%/365) × 21 = ₤172.60', note: 'Retroactively materialised' },
      { label: 'Phase 2: Apr 01 → Apr 30', value: '30 days', note: 'Next cycle continues on remaining ₤8,000' },
      { label: 'Interest Phase 2', value: '₤8,000 × (30%/365) × 30 = ₤197.26', note: 'Runs on unpaid balance only in cycle 2' },
      { label: 'Total Interest', value: '₤172.60 + ₤197.26 = ₤369.86', note: ' Posted at Apr 30 cut' },
    ],
    formula: 'IF full_payment_by_due_date → I = 0  ELSE  I = P_full × (R / 365) × D_from_tx_date  (phase 1) + P_remaining × (R / 365) × D_next_cycle (phase 2)',
    variables: { 'P_full': 'Full transaction amount', 'P_remaining': 'Unpaid balance', R: 'Annual rate (decimal)', 'D_from_tx_date': 'Days from transaction date to statement cut', 'D_next_cycle': 'Days in subsequent cycle on remaining balance' },
    waiverLogic: 'FULL_PAYMENT_BY_DUE_DATE: Shadow accrual from purchase date is written off if fully paid. Unlike Product A, if NOT paid in full, interest retroactively materialises from transaction date (not next cycle start).',
  },
]

// ── INTEREST FORMULAS & PSEUDOCODE ──────────────────────────────────────
export const formulas = [
  {
    id: 'FM-001',
    label: 'Daily Simple Interest',
    formula: 'I = P × (R ÷ 365) × D',
    latex: 'I = P \\times \\frac{R}{365} \\times D',
    components: { I: 'Interest charge (EGP)', P: 'Principal balance (EGP)', R: 'Annual interest rate (as decimal, e.g., 0.36)', D: 'Number of calendar days in accrual period' },
    applicableTo: ['PURCHASE (Product A, B)', 'CASH_ADVANCE'],
    color: '#3563d4',
  },
  {
    id: 'FM-002',
    label: 'Effective Annual Rate (EAR)',
    formula: 'EAR = (1 + R/365)^365 - 1',
    latex: 'EAR = \\left(1 + \\frac{R}{365}\\right)^{365} - 1',
    components: { EAR: 'Effective annual rate (accounts for daily compounding)', R: 'Nominal annual rate (decimal)' },
    applicableTo: ['Reporting / APR disclosure'],
    color: '#d97706',
  },
  {
    id: 'FM-003',
    label: 'Monthly Instalment Interest',
    formula: 'I_monthly = P × (R ÷ 12)',
    components: { I_monthly: 'Monthly interest payment', P: 'Outstanding instalment plan balance', R: 'Annual rate (decimal)' },
    applicableTo: ['INSTALMENT plans'],
    color: '#7c3aed',
  },
  {
    id: 'FM-004',
    label: 'Daily Balance Accrual (Daily Periodic Rate)',
    formula: 'DPR = R ÷ 365\nAccrual_n = Balance_n × DPR\nTotal = Σ Accrual_n for all days in cycle',
    components: { DPR: 'Daily Periodic Rate', 'Balance_n': 'End-of-day balance on day n', 'Accrual_n': 'Single-day interest amount' },
    applicableTo: ['CASH_ADVANCE', 'PURCHASE (post-grace-period fail)'],
    color: '#dc2626',
  },
]

export const pseudocode = `// ─────────────────────────────────────────────────────
// INTEREST CALCULATION ENGINE — CYCLE-END PSEUDOCODE
// Runs at statement cut date for each active account
// ─────────────────────────────────────────────────────

function calculateCycleInterest(account, cycleStart, cycleEnd) {
  const config = getProductInterestConfig(account.productCode)
  let totalInterest = 0

  for (const component of ['PURCHASE', 'CASH_ADVANCE', 'INSTALMENT']) {
    const comp = config.components[component]

    // 1. CHECK ACCRUAL STOP CONDITION
    if (STOP_STATUSES.includes(account.status)) {
      // e.g. CHARGED_OFF, CLOSED
      continue  // No interest on stopped accounts
    }

    // 2. GET TRANSACTIONS FOR THIS COMPONENT IN CYCLE
    const txns = account.transactions.filter(
      t => t.component === component && t.date >= cycleStart
    )

    // 3. DETERMINE INTEREST START DATE
    let interestStartDate = comp.interestStartRule === 'TRANSACTION_DATE'
      ? txns[0]?.date                  // Cash advance: from tx date
      : comp.interestStartRule === 'PURCHASE_DATE'
        ? txns[0]?.date                // Product B: from purchase date
        : cycleStart                   // Product A: from cycle start

    // 4. COMPUTE DAILY ACCRUAL
    let accrual = 0
    if (comp.compoundingMethod === 'Daily') {
      const dailyRate = comp.annualRate / 100 / 365
      const days = daysBetween(interestStartDate, cycleEnd)
      accrual = account.balanceByComponent[component] * dailyRate * days
    } else if (comp.compoundingMethod === 'Monthly') {
      const monthlyRate = comp.annualRate / 100 / 12
      accrual = account.balanceByComponent[component] * monthlyRate
    }

    // 5. GRACE PERIOD & WAIVER CHECK (PURCHASE only)
    if (component === 'PURCHASE' && comp.waiverCondition === 'FULL_PAYMENT_BY_DUE_DATE') {
      const dueDate = addDays(cycleEnd, comp.waiverDueDateOffset)
      const payment = getPaymentReceivedBy(account, dueDate)

      if (payment >= account.statementBalance) {
        accrual = 0  // FULL PAYMENT WAIVER
        logWaiver(account, component, accrual, 'Grace period — full payment received')
      } else if (payment > 0) {
        // Partial payment: interest on FULL balance (not just remaining)
        const fullBilledBalance = account.statementBalance
        const dailyRate = comp.annualRate / 100 / 365
        const days = daysBetween(interestStartDate, cycleEnd)
        accrual = fullBilledBalance * dailyRate * days
        logPartialInterest(account, component, accrual, payment)
      }
    }

    totalInterest += applyVAT(accrual, 0)  // Interest is VAT-exempt in Egypt
    account.accrualLedger[component] = accrual
  }

  // 6. POST INTEREST TO ACCOUNT
  postInterestCharge(account, totalInterest, cycleEnd)
  return totalInterest
}

// ─────────────────────────────
// INTEREST STOP / RESUME RULES
// ─────────────────────────────

const STOP_STATUSES  = ['CHARGED_OFF', 'CLOSED', 'DECEASED']
const PAUSE_STATUSES = ['PAYMENT_ARRANGEMENT', 'HARDSHIP_PLAN']

function shouldAccrueInterest(account) {
  if (STOP_STATUSES.includes(account.status))  return 'STOP'   // Permanent stop
  if (PAUSE_STATUSES.includes(account.status)) return 'PAUSE'  // Temporary hold
  return 'ACCRUE'
}
`

// ── GRACE PERIOD CONFIGURATION ────────────────────────────────────────
export const gracePeriodRules = [
  {
    name: 'Standard Grace Period',
    description: 'Customer has N days from statement date to pay in full and avoid interest.',
    rule: 'IF payment_received ≥ statement_balance AND payment_date ≤ (statement_date + grace_days) THEN waive_interest := TRUE',
    products: ['Visa Classic Unsecure (25 days)', 'Visa Gold Secure (25 days)', 'Mastercard Gold Unsecure (25 days)'],
    graceType: 'NEXT_CYCLE_START',
    color: '#3563d4',
  },
  {
    name: 'Extended Grace Period',
    description: 'Premium products get 30-day grace window with purchase-date interest accrual.',
    rule: 'IF payment_received ≥ statement_balance AND payment_date ≤ (statement_date + 30) THEN waive_interest := TRUE ELSE materialise_from_tx_date',
    products: ['Visa Platinum Secure (30 days)', 'Mastercard World Elite Secure (30 days)'],
    graceType: 'PURCHASE_DATE',
    color: '#7c3aed',
  },
  {
    name: 'No Grace Period (Cash)',
    description: 'Cash advance interest starts on the transaction date with no waiver possible.',
    rule: 'ALWAYS accrue from transaction_date; no payment behaviour can waive this',
    products: ['All products — Cash Advance component'],
    graceType: 'NONE',
    color: '#dc2626',
  },
]

// ── STATUS-BASED INTEREST STOP / RESUME ───────────────────────────────
export const interestStatusRules = [
  { status: 'NORMAL',               interestAction: 'ACCRUE',   colour: '#16a34a', description: 'Regular accrual on all components per product configuration' },
  { status: 'DELINQUENT',           interestAction: 'ACCRUE',   colour: '#d97706', description: 'Interest continues at normal rate; late payment fee also posted' },
  { status: 'SUSPENDED',            interestAction: 'ACCRUE',   colour: '#ea580c', description: 'Interest continues; transactions blocked but balance keeps growing' },
  { status: 'PAYMENT_ARRANGEMENT',  interestAction: 'REDUCED',  colour: '#0284c7', description: 'Reduced interest rate per agreed arrangement (ADMIN configurable)' },
  { status: 'HARDSHIP_PLAN',        interestAction: 'PAUSED',   colour: '#7c3aed', description: 'Interest paused for arrangement period; resumes on exit if balance remains' },
  { status: 'FRAUD_HOLD',           interestAction: 'PAUSED',   colour: '#d97706', description: 'Interest paused pending investigation; retroactively waived if fraud confirmed' },
  { status: 'CHARGED_OFF',          interestAction: 'STOPPED',  colour: '#dc2626', description: 'Interest stops permanently; balance written off to loss provision' },
  { status: 'CLOSED',               interestAction: 'STOPPED',  colour: '#475569', description: 'No accrual once account is closed; any remaining balance in collections' },
  { status: 'DECEASED',             interestAction: 'STOPPED',  colour: '#475569', description: 'Interest stops on notification of death; estate servicing rules apply' },
]

// ── POSTING RULES ────────────────────────────────────────────────────
export const postingRules = [
  { step: 1, label: 'Cycle-End Trigger',     detail: 'Batch job fires at 23:59:59 on statement cut date for all accounts in that cut group.' },
  { step: 2, label: 'Accrual Computation',   detail: 'For each account: iterate balance components, apply formula (daily rate × days × balance), check grace/waiver conditions.' },
  { step: 3, label: 'Waiver Resolution',     detail: 'Query payment ledger: check if full payment received by due date. If yes, set accrual = 0 and log waiver event.' },
  { step: 4, label: 'Posting to Ledger',     detail: 'Create debit entry on INTEREST_RECEIVABLE ledger; credit INTEREST_INCOME GL. Outstanding balance increases by interest amount.' },
  { step: 5, label: 'Statement Inclusion',   detail: 'Interest charge appears as line item on statement with component description, rate, days, formula breakdown.' },
  { step: 6, label: 'Min Payment Update',    detail: 'Minimum payment recalculated: MAX(flat minimum, % of total outstanding including new interest).' },
  { step: 7, label: 'Customer Notification', detail: 'SMS/email sent with statement summary including interest breakdown and due date.' },
  { step: 8, label: 'Audit Record',          detail: 'Immutable audit entry: account ID, component, rate used, days, formula, result, waiver outcome, operator (SYSTEM/BATCH).' },
]

// ── MOCK INTEREST ACCRUAL LOG ─────────────────────────────────────────
export const interestAccrualLog = [
  { id: 'INT-001', cardId: 'CARD-001', component: 'PURCHASE',     rate: 30, days: 30, principal: 25000,  interest: 616.44,  waived: false, postDate: '2026-03-31', product: 'Visa Platinum Secure'     },
  { id: 'INT-002', cardId: 'CARD-001', component: 'CASH_ADVANCE', rate: 36, days: 15, principal: 3000,   interest: 44.38,   waived: false, postDate: '2026-03-31', product: 'Visa Platinum Secure'     },
  { id: 'INT-003', cardId: 'CARD-002', component: 'PURCHASE',     rate: 36, days: 30, principal: 12000,  interest: 354.25,  waived: true,  postDate: '2026-03-31', product: 'Visa Classic Unsecure'    },
  { id: 'INT-004', cardId: 'CARD-003', component: 'PURCHASE',     rate: 33, days: 30, principal: 8500,   interest: 230.14,  waived: false, postDate: '2026-03-31', product: 'Mastercard Gold Unsecure'  },
  { id: 'INT-005', cardId: 'CARD-004', component: 'INSTALMENT',   rate: 22, days: 30, principal: 15000,  interest: 271.23,  waived: false, postDate: '2026-03-31', product: 'Visa Gold Secure'          },
  { id: 'INT-006', cardId: 'CARD-002', component: 'CASH_ADVANCE', rate: 39, days: 22, principal: 7500,   interest: 175.96,  waived: false, postDate: '2026-03-31', product: 'Mastercard Gold Unsecure'  },
]
