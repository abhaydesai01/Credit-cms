// ── CREDIT CYCLE CONFIGURATION ──────────────────────────────────────────
// Per-product cycle parameters: duration, cut day, pay-by offset, grace days

export const cycleConfigs = [
  {
    id: 'CYC-001',
    product: 'Visa Classic Unsecure',
    productCode: 'VISA_CLASSIC_UNSEC',
    color: '#3563d4',
    cycleDuration: 30,
    cycleDurationUnit: 'Days',
    statementCutDay: 28,
    payByDateOffset: 25,       // days after statement cut
    gracePeriodDays: 25,
    firstCycleRule: 'PRORATA', // PRORATA | FULL_CYCLE | SKIP_FIRST
    cycleStartBasis: 'ACCOUNT_OPEN_DATE',
    minimumPaymentMethod: 'HIGHER_OF',
    minPayFlat: 200,
    minPayPercentage: 5,
    minPayIncludesInterest: true,
    minPayIncludesFees: true,
    lateFeeGraceDays: 3,
    example: { openDate: '2026-01-15', firstCutDate: '2026-02-12', firstPayBy: '2026-03-09' },
  },
  {
    id: 'CYC-002',
    product: 'Visa Gold Secure',
    productCode: 'VISA_GOLD_SEC',
    color: '#d97706',
    cycleDuration: 30,
    cycleDurationUnit: 'Days',
    statementCutDay: 28,
    payByDateOffset: 25,
    gracePeriodDays: 25,
    firstCycleRule: 'PRORATA',
    cycleStartBasis: 'ACCOUNT_OPEN_DATE',
    minimumPaymentMethod: 'HIGHER_OF',
    minPayFlat: 300,
    minPayPercentage: 5,
    minPayIncludesInterest: true,
    minPayIncludesFees: true,
    lateFeeGraceDays: 3,
    example: { openDate: '2026-02-01', firstCutDate: '2026-03-01', firstPayBy: '2026-03-26' },
  },
  {
    id: 'CYC-003',
    product: 'Visa Platinum Secure',
    productCode: 'VISA_PLAT_SEC',
    color: '#7c3aed',
    cycleDuration: 30,
    cycleDurationUnit: 'Days',
    statementCutDay: 1,
    payByDateOffset: 30,
    gracePeriodDays: 30,
    firstCycleRule: 'FULL_CYCLE',
    cycleStartBasis: 'FIXED_CALENDAR',
    minimumPaymentMethod: 'HIGHER_OF',
    minPayFlat: 500,
    minPayPercentage: 3,
    minPayIncludesInterest: true,
    minPayIncludesFees: true,
    lateFeeGraceDays: 5,
    example: { openDate: '2026-01-20', firstCutDate: '2026-03-01', firstPayBy: '2026-03-31' },
  },
  {
    id: 'CYC-004',
    product: 'Mastercard Gold Unsecure',
    productCode: 'MC_GOLD_UNSEC',
    color: '#ea580c',
    cycleDuration: 30,
    cycleDurationUnit: 'Days',
    statementCutDay: 15,
    payByDateOffset: 25,
    gracePeriodDays: 25,
    firstCycleRule: 'PRORATA',
    cycleStartBasis: 'ACCOUNT_OPEN_DATE',
    minimumPaymentMethod: 'HIGHER_OF',
    minPayFlat: 300,
    minPayPercentage: 5,
    minPayIncludesInterest: true,
    minPayIncludesFees: true,
    lateFeeGraceDays: 3,
    example: { openDate: '2026-02-10', firstCutDate: '2026-03-15', firstPayBy: '2026-04-09' },
  },
  {
    id: 'CYC-005',
    product: 'Mastercard World Elite Secure',
    productCode: 'MC_WORLD_ELITE',
    color: '#0284c7',
    cycleDuration: 30,
    cycleDurationUnit: 'Days',
    statementCutDay: 1,
    payByDateOffset: 30,
    gracePeriodDays: 30,
    firstCycleRule: 'FULL_CYCLE',
    cycleStartBasis: 'FIXED_CALENDAR',
    minimumPaymentMethod: 'HIGHER_OF',
    minPayFlat: 500,
    minPayPercentage: 2,
    minPayIncludesInterest: true,
    minPayIncludesFees: true,
    lateFeeGraceDays: 5,
    example: { openDate: '2026-01-05', firstCutDate: '2026-02-01', firstPayBy: '2026-03-03' },
  },
]

// ── PAYMENT CHANNELS ────────────────────────────────────────────────────
export const paymentChannels = [
  {
    id: 'CH-ATM',
    channel: 'ATM',
    icon: '🏧',
    color: '#3563d4',
    description: 'Cash deposit at bank-owned or network ATMs',
    supportedMethods: ['Cash Deposit', 'Cheque Deposit (image)'],
    authRequired: 'Card + PIN',
    maxAmountPerTx: 50000,
    dailyLimit: 100000,
    cutoffTime: 'Real-time (24/7)',
    settlementSpeed: 'Instant (own ATM) / T+1 (network)',
    validationRules: [
      'Card must be ACTIVE or DELINQUENT status',
      'Payment amount ≥ 0 and ≤ daily limit',
      'Cash deposit accepted in denominations: 10, 20, 50, 100, 200',
      'Cheque deposits held for 3 business days clearance',
    ],
    postingFlow: 'ATM → Switch → CMS Payment Engine → GL Posting → Balance Update',
  },
  {
    id: 'CH-POS',
    channel: 'POS',
    icon: '💳',
    color: '#16a34a',
    description: 'Payment at merchant POS via card-present or contactless',
    supportedMethods: ['Debit from linked current/savings account'],
    authRequired: 'Card + PIN / Contactless (< ₤500)',
    maxAmountPerTx: 200000,
    dailyLimit: 500000,
    cutoffTime: 'Real-time (merchant hours)',
    settlementSpeed: 'T+0 (instant posting)',
    validationRules: [
      'Card must be ACTIVE status',
      'Linked debit account must have sufficient balance',
      'Payment amount ≤ outstanding balance (no overpayment via POS)',
      'EMV chip validation or contactless NFC',
    ],
    postingFlow: 'POS → Acquirer → Network → CMS Engine → Cross-Account Transfer → GL',
  },
  {
    id: 'CH-GUI',
    channel: 'GUI (Internet/Mobile Banking)',
    icon: '🖥️',
    color: '#7c3aed',
    description: 'Self-service payment via online banking or mobile app',
    supportedMethods: ['Internal Transfer', 'Standing Order', 'Scheduled Payment'],
    authRequired: 'Username + Password + OTP',
    maxAmountPerTx: 999999,
    dailyLimit: 999999,
    cutoffTime: 'Real-time (24/7)',
    settlementSpeed: 'Instant (same bank) / T+1 (inter-bank)',
    validationRules: [
      'Customer authenticated via 2FA',
      'Source account must belong to same customer (AML check)',
      'Standing orders validate: frequency, start date, end condition',
      'Scheduled payments must be ≥ T+1',
      'Overpayment allowed up to (outstanding + 10% surplus cap)',
    ],
    postingFlow: 'GUI → API Gateway → Payment Service → CMS Engine → GL → Notification',
  },
  {
    id: 'CH-CBS',
    channel: 'CBS File Exchange',
    icon: '🏦',
    color: '#d97706',
    description: 'Batch payment via Core Banking System file exchange (financial claim)',
    supportedMethods: ['Auto-Debit (Direct Debit)', 'Bulk Payment File'],
    authRequired: 'System-to-system (mTLS + HMAC)',
    maxAmountPerTx: 999999,
    dailyLimit: 'Unlimited',
    cutoffTime: 'Batch window: 18:00 – 20:00',
    settlementSpeed: 'T+0 (same-day if before cutoff) / T+1',
    validationRules: [
      'File must conform to agreed fixed-width/CSV format',
      'Account reference must exist in CMS',
      'Debit account must be active in CBS',
      'Payment amount must match min-pay or full-pay or custom %',
      'File-level checksum + record count trailer validation',
    ],
    postingFlow: 'CMS → Claim File Gen → SFTP → CBS → Debit Execution → Response File → CMS Posting',
  },
]

// ── FINANCIAL CLAIM FILE SPECIFICATION ──────────────────────────────────
export const claimFileSpec = {
  fileName: 'CMS_CLAIM_YYYYMMDD_SEQ.dat',
  encoding: 'UTF-8',
  delimiter: '|',
  recordTypes: ['H (Header)', 'D (Detail)', 'T (Trailer)'],
  generationTrigger: 'Auto at statement cut date + 1 business day',
  generationSchedule: 'Daily batch at 06:00 for all accounts with due dates in next 5 business days',
  transferProtocol: 'SFTP with mTLS',
  responseFileName: 'CBS_RESPONSE_YYYYMMDD_SEQ.dat',
  responseWindow: 'T+0 by 20:00',

  headerFields: [
    { field: 'RecordType',    type: 'CHAR(1)',   value: 'H',                        description: 'Record type indicator' },
    { field: 'FileDate',      type: 'DATE(8)',   value: 'YYYYMMDD',                 description: 'Generation date' },
    { field: 'SequenceNo',    type: 'NUM(4)',     value: 'Auto-increment',           description: 'Daily sequence number' },
    { field: 'SourceSystem',  type: 'CHAR(10)',  value: 'CMS_CARDS',                description: 'Originating system' },
    { field: 'TargetSystem',  type: 'CHAR(10)',  value: 'CBS_CORE',                 description: 'Destination system' },
    { field: 'TotalRecords',  type: 'NUM(8)',     value: 'Count of D records',       description: 'Total detail records' },
  ],

  detailFields: [
    { field: 'RecordType',        type: 'CHAR(1)',   example: 'D',                   description: 'Detail record indicator' },
    { field: 'AccountRef',        type: 'CHAR(20)',  example: 'ACC-2026-001',         description: 'CMS account reference' },
    { field: 'CardNumber',        type: 'CHAR(16)',  example: '4532XXXXXXXX1234',     description: 'Primary card PAN (masked)' },
    { field: 'CustomerID',        type: 'CHAR(15)',  example: 'CUS-001',              description: 'Customer identifier' },
    { field: 'StatementBalance',  type: 'NUM(15,2)', example: '15000.00',             description: 'Total statement balance' },
    { field: 'MinimumPayment',    type: 'NUM(15,2)', example: '750.00',               description: 'Calculated minimum payment' },
    { field: 'PaymentPercentage', type: 'NUM(5,2)',  example: '100.00',               description: 'Payment % (100=full, 5=min)' },
    { field: 'ClaimAmount',       type: 'NUM(15,2)', example: '15000.00',             description: 'Actual debit amount' },
    { field: 'DebitAccountNo',    type: 'CHAR(20)',  example: '0012345678901',         description: 'CBS debit account number' },
    { field: 'DebitAccountType',  type: 'CHAR(1)',   example: 'S',                   description: 'S=Savings, C=Current' },
    { field: 'DueDate',           type: 'DATE(8)',   example: '20260425',             description: 'Payment due date' },
    { field: 'PaymentOption',     type: 'CHAR(1)',   example: 'F',                   description: 'F=Full, M=Minimum, C=Custom' },
    { field: 'Currency',          type: 'CHAR(3)',   example: 'EGP',                  description: 'Currency code' },
  ],

  trailerFields: [
    { field: 'RecordType',    type: 'CHAR(1)',    value: 'T',                        description: 'Trailer record indicator' },
    { field: 'TotalRecords',  type: 'NUM(8)',      value: 'Sum of D records',         description: 'Record count for reconciliation' },
    { field: 'TotalAmount',   type: 'NUM(18,2)',   value: 'Sum of ClaimAmount',       description: 'Total claim value' },
    { field: 'Checksum',      type: 'CHAR(32)',    value: 'SHA-256 hash',             description: 'File integrity checksum' },
  ],

  cbsIntegrationFlow: [
    { step: 1, label: 'Statement Cut',           detail: 'CMS generates statement at cycle end; calculates min payment and full balance' },
    { step: 2, label: 'Claim File Generation',   detail: 'T+1 at 06:00: batch job creates claim file for all accounts with auto-debit enabled' },
    { step: 3, label: 'File Validation',         detail: 'Header/trailer checksums verified; record-level field validation (account exists, format check)' },
    { step: 4, label: 'SFTP Transfer',           detail: 'File pushed to CBS via SFTP with mTLS certificate authentication' },
    { step: 5, label: 'CBS Debit Execution',     detail: 'CBS validates funds availability; debits linked savings/current account; marks success/fail' },
    { step: 6, label: 'Response File Return',    detail: 'CBS returns response file by 20:00 same day with per-record status (SUCCESS/FAIL/PARTIAL)' },
    { step: 7, label: 'Response Processing',     detail: 'CMS processes response: successful debits → credit card payment posting; failed → retry queue' },
    { step: 8, label: 'Reconciliation',          detail: 'T+1 morning: GL reconciliation between CMS payment ledger and CBS debit ledger' },
  ],
}

// ── MINIMUM PAYMENT CALCULATION ─────────────────────────────────────────
export const minPaymentRules = {
  formula: 'MIN_PAY = MAX(FlatMinimum, Outstanding × Percentage) + InterestPosted + FeesPosted',
  formulaCode: `function calculateMinPayment(account, config) {
  const baseCalc = Math.max(
    config.minPayFlat,
    account.outstandingBalance * (config.minPayPercentage / 100)
  )

  let minPay = baseCalc

  // Always include full interest and fees
  if (config.minPayIncludesInterest) {
    minPay += account.interestThisCycle
  }
  if (config.minPayIncludesFees) {
    minPay += account.feesThisCycle
  }

  // Cap at outstanding balance
  minPay = Math.min(minPay, account.outstandingBalance)

  // Must be at least the overdue amount
  if (account.pastDueAmount > 0) {
    minPay = Math.max(minPay, account.pastDueAmount + baseCalc)
  }

  return Math.round(minPay * 100) / 100
}`,

  parameters: [
    { param: 'Flat Minimum',          desc: 'Minimum floor amount regardless of balance',            example: '₤200 (Classic) / ₤500 (Platinum)' },
    { param: 'Percentage',            desc: 'Percentage of total outstanding balance',                example: '5% (Classic) / 3% (Platinum) / 2% (Elite)' },
    { param: 'Include Interest',      desc: 'Whether cycle interest is added to min payment',         example: 'Always YES per CBE requirement' },
    { param: 'Include Fees',          desc: 'Whether cycle fees are added to min payment',            example: 'Always YES' },
    { param: 'Past Due Inclusion',    desc: 'Past due amounts are always fully included',             example: 'Overdue from prior cycles added on top' },
    { param: 'Cap Rule',              desc: 'Min payment cannot exceed total outstanding',            example: 'MIN(calc, outstanding)' },
    { param: 'Late Fee Grace',        desc: 'Days after due date before late fee triggers',           example: '3 days (Classic) / 5 days (Platinum)' },
  ],

  workedExample: {
    outstanding: 15000,
    interestThisCycle: 370,
    feesThisCycle: 50,
    pastDue: 0,
    flat: 300,
    percentage: 5,
    step1: 'MAX(₤300, ₤15,000 × 5%) = MAX(₤300, ₤750) = ₤750',
    step2: '₤750 + ₤370 (interest) + ₤50 (fees) = ₤1,170',
    step3: 'MIN(₤1,170, ₤15,000) = ₤1,170',
    result: 1170,
  },
}

// ── PAYMENT ALLOCATION LOGIC ────────────────────────────────────────────
export const allocationRules = {
  description: 'When a payment is received, it is allocated across balance components in a strict priority order. This prioritization follows regulatory requirements and industry practice.',
  priorityOrder: [
    { priority: 1, component: 'Past Due Amount',     reason: 'Regulatory: overdue amounts must be cleared first to prevent delinquency escalation', color: '#dc2626' },
    { priority: 2, component: 'Interest Charges',     reason: 'Interest posted this cycle — must be paid per min-pay rules',                         color: '#ea580c' },
    { priority: 3, component: 'Fees & Penalties',     reason: 'Posted fees (annual, late payment, overlimit) cleared next',                          color: '#d97706' },
    { priority: 4, component: 'Cash Advance Balance', reason: 'Higher-rate component prioritized to reduce interest burden on customer',              color: '#7c3aed' },
    { priority: 5, component: 'Purchase Balance',     reason: 'Standard-rate component, allocated after higher-cost components',                      color: '#3563d4' },
    { priority: 6, component: 'Instalment Balance',   reason: 'Instalment plans have fixed schedules; only instalment EMI allocated here',            color: '#0284c7' },
    { priority: 7, component: 'Surplus / Overpayment',reason: 'Any remaining amount credited as surplus to available limit',                          color: '#16a34a' },
  ],

  workedExample: {
    paymentReceived: 3000,
    components: [
      { component: 'Past Due',        owed: 500,   allocated: 500,  remaining: 2500 },
      { component: 'Interest',        owed: 370,   allocated: 370,  remaining: 2130 },
      { component: 'Fees',            owed: 50,    allocated: 50,   remaining: 2080 },
      { component: 'Cash Advance',    owed: 3000,  allocated: 2080, remaining: 0    },
      { component: 'Purchase',        owed: 8000,  allocated: 0,    remaining: 0    },
      { component: 'Instalment EMI',  owed: 1500,  allocated: 0,    remaining: 0    },
      { component: 'Surplus',         owed: 0,     allocated: 0,    remaining: 0    },
    ],
    summary: 'Payment of ₤3,000 fully allocated: ₤500 past due + ₤370 interest + ₤50 fees + ₤2,080 against cash advance. Purchase and instalment balances remain unchanged.',
  },

  regulatoryNotes: [
    'CBE requirement: payments must first reduce overdue amounts before current balance',
    'For minimum payments, allocation follows the above priority',
    'For payments exceeding minimum: excess applied to highest-rate component first',
    'Standing order payments may specify: FULL, MINIMUM, or CUSTOM percentage',
  ],
}

// ── SURPLUS / OVERPAYMENT HANDLING ──────────────────────────────────────
export const surplusHandling = {
  policies: [
    {
      id: 'SP-001',
      policy: 'Credit to Available Limit',
      description: 'Surplus increases available credit limit beyond original. Available = CreditLimit - Outstanding + Surplus.',
      isDefault: true,
      color: '#16a34a',
      maxSurplus: 'No cap (bank policy)',
    },
    {
      id: 'SP-002',
      policy: 'Hold as Deposit',
      description: 'Surplus held in suspense; applied automatically to next statement balance. Earns 0% interest.',
      isDefault: false,
      color: '#3563d4',
      maxSurplus: '₤50,000',
    },
    {
      id: 'SP-003',
      policy: 'Auto-Refund',
      description: 'If surplus exceeds threshold for >30 days, auto-transfer back to linked account.',
      isDefault: false,
      color: '#d97706',
      maxSurplus: 'Threshold: ₤5,000',
    },
    {
      id: 'SP-004',
      policy: 'Block Overpayment',
      description: 'Reject payment if it would create surplus > 10% of credit limit. Used for secured cards.',
      isDefault: false,
      color: '#dc2626',
      maxSurplus: '10% of credit limit',
    },
  ],
  currentPolicy: 'SP-001',
}

// ── CYCLE-END PROCESSING SEQUENCE ───────────────────────────────────────
export const cycleEndSequence = [
  {
    step: 1,
    label: 'Cut-Off Snapshot',
    icon: '📸',
    color: '#3563d4',
    timing: '23:59:59 on statement cut date',
    detail: 'Freeze account state: capture outstanding balance, transaction list, current limits, and component breakdowns.',
    inputs: ['Account master record', 'Transaction ledger', 'Pending holds'],
    outputs: ['Cycle snapshot record', 'Balance component freeze'],
  },
  {
    step: 2,
    label: 'Transaction Aggregation',
    icon: '📊',
    color: '#0284c7',
    timing: 'T+0 00:01',
    detail: 'Aggregate all posted transactions by component (purchases, cash advances, payments, adjustments, refunds).',
    inputs: ['Cycle snapshot', 'Posted transaction log'],
    outputs: ['Per-component transaction summary', 'New balance computation'],
  },
  {
    step: 3,
    label: 'Interest Calculation',
    icon: '💰',
    color: '#d97706',
    timing: 'T+0 00:05',
    detail: 'Run interest engine: per-component daily/monthly accrual, grace period check, waiver evaluation. Post interest charges.',
    inputs: ['Balance components', 'Product interest config', 'Payment history (for grace check)'],
    outputs: ['Interest charges per component', 'Waiver flags', 'GL entries'],
  },
  {
    step: 4,
    label: 'Fee Application',
    icon: '⚙️',
    color: '#7c3aed',
    timing: 'T+0 00:10',
    detail: 'Evaluate and post cycle fees: annual membership (anniversary match), monthly maintenance, over-limit, and other frequency-based fees.',
    inputs: ['Fee catalog', 'Product fee config', 'Exemption conditions', 'Account anniversary'],
    outputs: ['Fee postings', 'Waiver records', 'GL entries'],
  },
  {
    step: 5,
    label: 'Minimum Payment Calculation',
    icon: '🧮',
    color: '#ea580c',
    timing: 'T+0 00:12',
    detail: 'Calculate minimum due: MAX(flat, % × outstanding) + interest + fees + past-due. Cap at total outstanding.',
    inputs: ['Outstanding balance', 'Interest posted', 'Fees posted', 'Past due amount', 'Product min-pay config'],
    outputs: ['Minimum payment amount', 'Payment due date'],
  },
  {
    step: 6,
    label: 'Delinquency Evaluation',
    icon: '⚠️',
    color: '#dc2626',
    timing: 'T+0 00:15',
    detail: 'Check prior cycle payment status. If min-pay was not received by prior due date: increment DPD counter, evaluate status transition (NORMAL → DELINQUENT → SUSPENDED → CHARGED_OFF).',
    inputs: ['Payment ledger', 'Prior cycle min-pay', 'Current DPD counter', 'Collection policy'],
    outputs: ['Updated DPD', 'Status transition (if applicable)', 'Late fee trigger', 'Collection action'],
  },
  {
    step: 7,
    label: 'Statement Generation',
    icon: '📄',
    color: '#16a34a',
    timing: 'T+0 00:20',
    detail: 'Generate customer statement PDF/electronic: opening balance, transactions, interest breakdown, fees, new balance, minimum due, due date.',
    inputs: ['Cycle snapshot', 'Interest/fee postings', 'Min payment', 'DPD status'],
    outputs: ['Statement document', 'Statement summary record', 'e-Statement push'],
  },
  {
    step: 8,
    label: 'Claim File Generation',
    icon: '🏦',
    color: '#d97706',
    timing: 'T+1 06:00',
    detail: 'For accounts with auto-debit: generate financial claim file for CBS. Include account ref, payment amount, debit account, payment option.',
    inputs: ['Statement summary', 'Auto-debit enrollment', 'Linked CBS account'],
    outputs: ['Claim file (DAT)', 'SFTP transfer log'],
  },
  {
    step: 9,
    label: 'Notification Dispatch',
    icon: '📱',
    color: '#0284c7',
    timing: 'T+1 08:00',
    detail: 'Send SMS + email: statement ready, balance summary, minimum payment, due date. Delinquent accounts get additional collection SMS.',
    inputs: ['Statement summary', 'Customer contact details', 'Notification templates'],
    outputs: ['SMS/email delivery log', 'Push notification'],
  },
  {
    step: 10,
    label: 'GL Reconciliation',
    icon: '✅',
    color: '#16a34a',
    timing: 'T+1 09:00',
    detail: 'Automated GL reconciliation: match CMS postings with core banking GL entries. Flag discrepancies for manual review.',
    inputs: ['CMS posting ledger', 'CBS GL extract'],
    outputs: ['Reconciliation report', 'Exception queue'],
  },
]

// ── CYCLE CALENDAR (sample cycle dates for March 2026) ──────────────────
export const sampleCycleCalendar = [
  { date: '2026-03-01', events: [{ type: 'CUT', label: 'Statement Cut — Visa Platinum & MC Elite', color: '#7c3aed' }] },
  { date: '2026-03-02', events: [{ type: 'CLAIM', label: 'Claim File Gen (Platinum/Elite)', color: '#d97706' }] },
  { date: '2026-03-09', events: [{ type: 'DUE', label: 'Pay-By — Visa Classic (Feb cycle)', color: '#dc2626' }] },
  { date: '2026-03-15', events: [{ type: 'CUT', label: 'Statement Cut — MC Gold', color: '#ea580c' }] },
  { date: '2026-03-16', events: [{ type: 'CLAIM', label: 'Claim File Gen (MC Gold)', color: '#d97706' }] },
  { date: '2026-03-26', events: [{ type: 'DUE', label: 'Pay-By — Visa Gold (Feb cycle)', color: '#dc2626' }] },
  { date: '2026-03-28', events: [{ type: 'CUT', label: 'Statement Cut — Visa Classic & Visa Gold', color: '#3563d4' }] },
  { date: '2026-03-29', events: [{ type: 'CLAIM', label: 'Claim File Gen (Classic/Gold)', color: '#d97706' }] },
  { date: '2026-03-31', events: [{ type: 'DUE', label: 'Pay-By — Visa Platinum & MC Elite (Mar cycle)', color: '#dc2626' }] },
]
