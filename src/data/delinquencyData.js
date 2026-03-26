// ── DELINQUENCY LEVEL DEFINITIONS ───────────────────────────────────────
// Configurable per product group: 5 levels (0–4) with DPD ranges

export const delinquencyLevels = [
  {
    level: 0,
    name: 'Current',
    dpdRange: '0',
    color: '#16a34a',
    icon: '✅',
    description: 'Account is current; all minimum payments received on time.',
    bucketLabel: 'Current',
    ifrs9Stage: 'Stage 1',
    provisionRate: 0,
  },
  {
    level: 1,
    name: 'Early Delinquency',
    dpdRange: '1–30',
    color: '#d97706',
    icon: '⚠️',
    description: 'One minimum payment missed. Account enters early collection queue. SMS/email reminder sent.',
    bucketLabel: '1–30 DPD',
    ifrs9Stage: 'Stage 1',
    provisionRate: 1,
  },
  {
    level: 2,
    name: 'Moderate Delinquency',
    dpdRange: '31–60',
    color: '#ea580c',
    icon: '🟠',
    description: 'Two consecutive minimum payments missed. Account status → DELINQUENT. Collection calls initiated.',
    bucketLabel: '31–60 DPD',
    ifrs9Stage: 'Stage 2',
    provisionRate: 5,
  },
  {
    level: 3,
    name: 'Severe Delinquency',
    dpdRange: '61–90',
    color: '#dc2626',
    icon: '🔴',
    description: 'Three consecutive payments missed. Account suspended — all card transactions blocked. Legal notice sent.',
    bucketLabel: '61–90 DPD',
    ifrs9Stage: 'Stage 2',
    provisionRate: 20,
  },
  {
    level: 4,
    name: 'Charge-Off',
    dpdRange: '90+',
    color: '#7f1d1d',
    icon: '⛔',
    description: 'Account charged off per CBE regulation. Moved to recovery unit. Card permanently blocked. Full provisioning applied.',
    bucketLabel: '90+ DPD',
    ifrs9Stage: 'Stage 3',
    provisionRate: 100,
  },
]

// ── PRODUCT GROUP CONFIGURATION ─────────────────────────────────────────
export const productGroupConfig = [
  {
    group: 'Classic / Standard',
    products: ['Visa Classic Unsecure', 'MC Gold Unsecure'],
    color: '#3563d4',
    levels: [
      { level: 0, dpdStart: 0,  dpdEnd: 0,  penaltyAmount: 0,   lateFee: 0    },
      { level: 1, dpdStart: 1,  dpdEnd: 30, penaltyAmount: 250,  lateFee: 100  },
      { level: 2, dpdStart: 31, dpdEnd: 60, penaltyAmount: 500,  lateFee: 200  },
      { level: 3, dpdStart: 61, dpdEnd: 90, penaltyAmount: 1000, lateFee: 350  },
      { level: 4, dpdStart: 91, dpdEnd: 999, penaltyAmount: 0,   lateFee: 0    },
    ],
    resetThreshold: 2,
    irreversibleLevel: 4,
    resetCondition: 'Full minimum payment received',
  },
  {
    group: 'Premium / Elite',
    products: ['Visa Gold Secure', 'Visa Platinum Secure', 'MC World Elite Secure'],
    color: '#7c3aed',
    levels: [
      { level: 0, dpdStart: 0,  dpdEnd: 0,  penaltyAmount: 0,    lateFee: 0    },
      { level: 1, dpdStart: 1,  dpdEnd: 30, penaltyAmount: 200,   lateFee: 75   },
      { level: 2, dpdStart: 31, dpdEnd: 60, penaltyAmount: 400,   lateFee: 150  },
      { level: 3, dpdStart: 61, dpdEnd: 90, penaltyAmount: 800,   lateFee: 300  },
      { level: 4, dpdStart: 91, dpdEnd: 999, penaltyAmount: 0,    lateFee: 0    },
    ],
    resetThreshold: 2,
    irreversibleLevel: 4,
    resetCondition: 'Full minimum payment received',
  },
]

// ── LEVEL INCREMENT LOGIC ───────────────────────────────────────────────
export const incrementLogic = {
  description: 'Delinquency level is evaluated at each cycle-end. If the minimum payment was not received by the due date (plus late-fee grace), the DPD counter increments by the cycle length (30 days). The new DPD value determines the delinquency level.',
  rules: [
    { rule: 'DPD Increment',       detail: 'If MIN_PAY not received by (due_date + late_grace_days), DPD += 30',         icon: '📈' },
    { rule: 'Level Determination',  detail: 'New DPD value mapped to level via product group DPD ranges',                 icon: '🔢' },
    { rule: 'Penalty Posting',      detail: 'On level transition UP: post penalty amount per product group config',       icon: '💰' },
    { rule: 'Late Fee Posting',     detail: 'Late fee charged at each cycle-end where min-pay was missed',                icon: '⏰' },
    { rule: 'Status Transition',    detail: 'Account/card status updated per status impact map (e.g. ACTIVE → DELINQUENT)', icon: '🔄' },
    { rule: 'Collection Trigger',   detail: 'Collection action dispatched per level (SMS → Call → Legal → Recovery)',     icon: '📞' },
    { rule: 'Audit Record',         detail: 'Immutable audit entry: timestamp, old level, new level, DPD, action taken',  icon: '📋' },
  ],
  pseudocode: `function evaluateDelinquency(account, config) {
  const isMinPayReceived = account.paymentReceived >= account.minimumDue

  if (!isMinPayReceived) {
    account.dpd += account.cycleDuration  // typically +30
  } else {
    // Reset logic (see resetRules)
    if (account.delinquencyLevel <= config.resetThreshold) {
      account.dpd = 0
      account.delinquencyLevel = 0
    }
    return  // no further escalation
  }

  const oldLevel = account.delinquencyLevel
  const newLevel = config.levels.find(
    l => account.dpd >= l.dpdStart && account.dpd <= l.dpdEnd
  )?.level ?? 4

  if (newLevel > oldLevel) {
    postPenalty(account, config.levels[newLevel].penaltyAmount)
    postLateFee(account, config.levels[newLevel].lateFee)
    updateAccountStatus(account, newLevel)
    triggerCollection(account, newLevel)
    createAuditRecord(account, oldLevel, newLevel)
  }

  account.delinquencyLevel = newLevel
}`,
}

// ── LEVEL RESET RULES ───────────────────────────────────────────────────
export const resetRules = [
  {
    id: 'RST-001',
    name: 'Full Minimum Payment Reset',
    condition: 'Customer pays full minimum due amount by the due date',
    resetsTo: 'Level 0 (Current)',
    applicableUpTo: 'Level 2 (Moderate)',
    color: '#16a34a',
    icon: '✅',
    notes: 'DPD counter resets to 0. Account status reverts to ACTIVE.',
  },
  {
    id: 'RST-002',
    name: 'Partial Payment — No Reset',
    condition: 'Customer pays less than minimum due',
    resetsTo: 'No change — level maintained',
    applicableUpTo: 'All levels',
    color: '#d97706',
    icon: '⚠️',
    notes: 'DPD continues to increment at next cycle-end. Partial payment applied to balance but does not satisfy min-pay requirement.',
  },
  {
    id: 'RST-003',
    name: 'Irreversible Threshold',
    condition: 'Account reaches Level 4 (Charge-Off, 90+ DPD)',
    resetsTo: 'CANNOT be reset',
    applicableUpTo: 'N/A',
    color: '#dc2626',
    icon: '⛔',
    notes: 'Once charged off, account is permanently closed. Recovery via collections only. No reinstatement path.',
  },
  {
    id: 'RST-004',
    name: 'Level 3 Special Reset',
    condition: 'Full outstanding balance paid + management approval',
    resetsTo: 'Level 0 (with flag)',
    applicableUpTo: 'Level 3 only',
    color: '#7c3aed',
    icon: '🟣',
    notes: 'Requires ADMIN approval. Account marked with "previously delinquent" flag. 6-month monitoring period.',
  },
]

// ── STATUS IMPACT MAPPING ───────────────────────────────────────────────
export const statusImpactMap = [
  {
    level: 0,
    accountStatus: 'NORMAL',
    cardStatus: 'ACTIVE',
    interestAction: 'ACCRUE',
    authAllowed: true,
    cashAllowed: true,
    purchaseAllowed: true,
    limitsReduced: false,
    collectionAction: 'None',
    statusColor: '#16a34a',
  },
  {
    level: 1,
    accountStatus: 'NORMAL',
    cardStatus: 'ACTIVE',
    interestAction: 'ACCRUE',
    authAllowed: true,
    cashAllowed: true,
    purchaseAllowed: true,
    limitsReduced: false,
    collectionAction: 'SMS + Email reminder',
    statusColor: '#d97706',
  },
  {
    level: 2,
    accountStatus: 'DELINQUENT',
    cardStatus: 'ACTIVE (restricted)',
    interestAction: 'ACCRUE',
    authAllowed: true,
    cashAllowed: false,
    purchaseAllowed: true,
    limitsReduced: true,
    collectionAction: 'Collection calls + formal letter',
    statusColor: '#ea580c',
  },
  {
    level: 3,
    accountStatus: 'SUSPENDED',
    cardStatus: 'SUSPENDED',
    interestAction: 'ACCRUE',
    authAllowed: false,
    cashAllowed: false,
    purchaseAllowed: false,
    limitsReduced: true,
    collectionAction: 'Legal notice + field visit',
    statusColor: '#dc2626',
  },
  {
    level: 4,
    accountStatus: 'CHARGED_OFF',
    cardStatus: 'PERMANENTLY_BLOCKED',
    interestAction: 'STOPPED',
    authAllowed: false,
    cashAllowed: false,
    purchaseAllowed: false,
    limitsReduced: true,
    collectionAction: 'Recovery unit + external agency',
    statusColor: '#7f1d1d',
  },
]

// ── PENALTY SCHEDULE ────────────────────────────────────────────────────
export const penaltySchedule = [
  { fromLevel: 0, toLevel: 1, classicPenalty: 250,  classicLateFee: 100, premiumPenalty: 200,  premiumLateFee: 75,  trigger: 'First missed min-pay' },
  { fromLevel: 1, toLevel: 2, classicPenalty: 500,  classicLateFee: 200, premiumPenalty: 400,  premiumLateFee: 150, trigger: 'Second consecutive miss' },
  { fromLevel: 2, toLevel: 3, classicPenalty: 1000, classicLateFee: 350, premiumPenalty: 800,  premiumLateFee: 300, trigger: 'Third consecutive miss' },
  { fromLevel: 3, toLevel: 4, classicPenalty: 0,    classicLateFee: 0,   premiumPenalty: 0,    premiumLateFee: 0,   trigger: 'Charge-off — no further penalties' },
]

// ── COLLECTION WORKFLOW ─────────────────────────────────────────────────
export const collectionWorkflow = [
  {
    phase: 1,
    name: 'Pre-Collection (Soft)',
    triggerLevel: 1,
    dpdRange: '1–30',
    color: '#d97706',
    icon: '📨',
    actions: [
      'Automated SMS: "Your credit card minimum payment of ₤X is overdue. Please pay by [date] to avoid penalties."',
      'Automated email with payment link',
      'Push notification via mobile app',
      'IVR outbound call (day 7 and day 21)',
    ],
    escalation: 'If no payment by day 30 → escalate to Phase 2',
    sla: '4 contact attempts within 30 days',
  },
  {
    phase: 2,
    name: 'Collection (Active)',
    triggerLevel: 2,
    dpdRange: '31–60',
    color: '#ea580c',
    icon: '📞',
    actions: [
      'Assign dedicated collection officer',
      'Manual outbound calls (minimum 3 per week)',
      'Formal written notice via registered mail',
      'Offer payment arrangement / hardship plan',
      'Restrict cash advance access',
    ],
    escalation: 'If no payment by day 60 → escalate to Phase 3',
    sla: 'Daily contact attempts; payment arrangement offered by day 45',
  },
  {
    phase: 3,
    name: 'Legal / Recovery',
    triggerLevel: 3,
    dpdRange: '61–90',
    color: '#dc2626',
    icon: '⚖️',
    actions: [
      'Account suspended — all cards blocked',
      'Legal demand notice sent (14-day cure period)',
      'Field agent visit to customer address',
      'Offer final settlement at 90% of outstanding',
      'Report to credit bureau (Egyptian I-Score)',
    ],
    escalation: 'If no payment by day 90 → charge-off',
    sla: 'Legal notice within 5 days of Level 3; field visit within 14 days',
  },
  {
    phase: 4,
    name: 'Charge-Off / Write-Off',
    triggerLevel: 4,
    dpdRange: '90+',
    color: '#7f1d1d',
    icon: '⛔',
    actions: [
      'Account permanently closed and charged off',
      'Full provision booking (100% of outstanding)',
      'Handover to external recovery agency',
      'I-Score negative reporting (remains 7 years)',
      'Possible legal proceedings for large balances (> ₤50,000)',
      'Interest accrual STOPPED per IFRS 9',
    ],
    escalation: 'Post-charge-off recovery monitored quarterly',
    sla: 'External agency assigned within 7 days of charge-off',
  },
]

// ── AGEING ANALYSIS (sample data) ───────────────────────────────────────
export const ageingReport = {
  snapshotDate: '2026-03-31',
  totalPortfolio: { accounts: 45200, outstanding: 678000000 },
  buckets: [
    { bucket: 'Current',   accounts: 38920, outstanding: 540000000, pct: 79.6, provision: 0,         color: '#16a34a' },
    { bucket: '1–30 DPD',  accounts: 3616,  outstanding: 74000000,  pct: 10.9, provision: 740000,     color: '#d97706' },
    { bucket: '31–60 DPD', accounts: 1356,  outstanding: 32000000,  pct: 4.7,  provision: 1600000,    color: '#ea580c' },
    { bucket: '61–90 DPD', accounts: 808,   outstanding: 18000000,  pct: 2.7,  provision: 3600000,    color: '#dc2626' },
    { bucket: '90+ DPD',   accounts: 500,   outstanding: 14000000,  pct: 2.1,  provision: 14000000,   color: '#7f1d1d' },
  ],
  rollRates: [
    { from: 'Current → 1–30',   rate: '2.8%', trend: 'stable' },
    { from: '1–30 → 31–60',     rate: '38.5%', trend: 'increasing' },
    { from: '31–60 → 61–90',    rate: '55.2%', trend: 'stable' },
    { from: '61–90 → 90+ (CO)',  rate: '62.0%', trend: 'decreasing' },
    { from: '1–30 → Current',    rate: '58.0%', trend: 'stable' },
  ],
}

// ── WORKED EXAMPLE: CUSTOMER JOURNEY L0 → L4 ───────────────────────────
export const workedExample = {
  customer: { name: 'Ahmed Hassan', cardProduct: 'Visa Classic Unsecure', creditLimit: 50000, accountRef: 'ACC-2026-042' },
  timeline: [
    {
      month: 'January 2026',
      level: 0,
      color: '#16a34a',
      dpd: 0,
      outstanding: 12500,
      minDue: 750,
      paymentMade: 800,
      paymentDate: '2026-01-25',
      dueDate: '2026-01-27',
      onTime: true,
      statusChange: null,
      penalty: 0,
      collectionAction: 'None',
      note: 'Payment received 2 days before due date. Account remains current.',
    },
    {
      month: 'February 2026',
      level: 0,
      color: '#16a34a',
      dpd: 0,
      outstanding: 18200,
      minDue: 1120,
      paymentMade: 1200,
      paymentDate: '2026-02-24',
      dueDate: '2026-02-27',
      onTime: true,
      statusChange: null,
      penalty: 0,
      collectionAction: 'None',
      note: 'Balance increased but min-pay received on time. Still Level 0.',
    },
    {
      month: 'March 2026',
      level: 1,
      color: '#d97706',
      dpd: 30,
      outstanding: 25300,
      minDue: 1515,
      paymentMade: 0,
      paymentDate: null,
      dueDate: '2026-03-27',
      onTime: false,
      statusChange: 'Level 0 → Level 1',
      penalty: 250,
      lateFee: 100,
      collectionAction: 'SMS + Email reminder sent on Day 1, IVR call on Day 7',
      note: 'No payment received by due date + 3 day grace. DPD = 30. Late fee ₤100 + penalty ₤250 posted.',
    },
    {
      month: 'April 2026',
      level: 2,
      color: '#ea580c',
      dpd: 60,
      outstanding: 27165,
      minDue: 2358,
      paymentMade: 500,
      paymentDate: '2026-04-15',
      dueDate: '2026-04-27',
      onTime: false,
      statusChange: 'Level 1 → Level 2 | Account → DELINQUENT',
      penalty: 500,
      lateFee: 200,
      collectionAction: 'Dedicated collection officer assigned. 3 calls/week. Formal letter sent.',
      note: 'Partial payment ₤500 does not meet min-pay ₤2,358. DPD = 60. Cash advance access revoked.',
    },
    {
      month: 'May 2026',
      level: 3,
      color: '#dc2626',
      dpd: 90,
      outstanding: 29035,
      minDue: 4452,
      paymentMade: 0,
      paymentDate: null,
      dueDate: '2026-05-27',
      onTime: false,
      statusChange: 'Level 2 → Level 3 | Account → SUSPENDED | Cards → SUSPENDED',
      penalty: 1000,
      lateFee: 350,
      collectionAction: 'Legal demand notice. Field agent visit. Settlement offer at 90%.',
      note: 'All cards blocked. Legal notice 14-day cure. I-Score reported. Settlement offered: ₤26,131.',
    },
    {
      month: 'June 2026',
      level: 4,
      color: '#7f1d1d',
      dpd: 120,
      outstanding: 30385,
      minDue: 0,
      paymentMade: 0,
      paymentDate: null,
      dueDate: '2026-06-27',
      onTime: false,
      statusChange: 'Level 3 → Level 4 | Account → CHARGED_OFF | Cards → PERMANENTLY_BLOCKED',
      penalty: 0,
      lateFee: 0,
      collectionAction: 'External recovery agency assigned. I-Score: Charged-off for 7 years.',
      note: 'Account permanently closed. Full provision ₤30,385 booked. Interest STOPPED. Recovery unit handover.',
    },
  ],
  summary: {
    totalPenalties: 1750,
    totalLateFees: 650,
    totalInterestAccrued: 4885,
    finalOutstanding: 30385,
    monthsToChargeOff: 4,
  },
}
