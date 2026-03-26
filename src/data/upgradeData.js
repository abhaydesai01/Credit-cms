// ── PRODUCT MIGRATION TYPES ─────────────────────────────────────────────
export const migrationTypes = [
  { id: 'UPGRADE',   label: 'Upgrade',   description: 'Move to higher-tier product with increased limits and benefits',   color: '#16a34a', icon: '⬆️' },
  { id: 'DOWNGRADE', label: 'Downgrade', description: 'Move to lower-tier product with reduced limits and benefits',       color: '#d97706', icon: '⬇️' },
  { id: 'LATERAL',   label: 'Lateral',   description: 'Switch to same-tier product within the same scheme (e.g. rewards)', color: '#3563d4', icon: '↔️' },
]

// ── TRIGGER CONDITIONS ──────────────────────────────────────────────────
export const triggerConditions = [
  { id: 'TRG-001', type: 'UPGRADE',   trigger: 'Customer Request',           channel: 'GUI / Branch / Call Centre',    requiresApproval: true,  autoTriggered: false, condition: 'Customer submits upgrade request via any channel',                                      color: '#16a34a', icon: '👤' },
  { id: 'TRG-002', type: 'UPGRADE',   trigger: 'Income Increase',            channel: 'System / Batch',                requiresApproval: true,  autoTriggered: true,  condition: 'Verified salary increase ≥ 30% or new income bracket qualifies for higher tier',        color: '#16a34a', icon: '💰' },
  { id: 'TRG-003', type: 'UPGRADE',   trigger: 'Loyalty-Based Auto-Upgrade', channel: 'System / Batch',                requiresApproval: false, autoTriggered: true,  condition: 'Account active ≥ 24 months, zero delinquency, avg utilisation 40–70%',                 color: '#16a34a', icon: '⭐' },
  { id: 'TRG-004', type: 'UPGRADE',   trigger: 'Campaign Offer',             channel: 'System / Marketing',            requiresApproval: false, autoTriggered: true,  condition: 'Targeted campaign per marketing CRM segmentation criteria',                            color: '#16a34a', icon: '📣' },
  { id: 'TRG-005', type: 'DOWNGRADE', trigger: 'Customer Request',           channel: 'GUI / Branch / Call Centre',    requiresApproval: true,  autoTriggered: false, condition: 'Customer requests voluntary downgrade (e.g. to reduce annual fees)',                    color: '#d97706', icon: '👤' },
  { id: 'TRG-006', type: 'DOWNGRADE', trigger: 'Delinquency-Based',          channel: 'System / Batch',                requiresApproval: false, autoTriggered: true,  condition: 'Account reaches delinquency Level 2+ and stays for 2 consecutive cycles',             color: '#d97706', icon: '⚠️' },
  { id: 'TRG-007', type: 'DOWNGRADE', trigger: 'Income Reduction',           channel: 'System / Batch',                requiresApproval: true,  autoTriggered: true,  condition: 'Verified salary decrease ≥ 25% or no longer meets minimum income for current tier',    color: '#d97706', icon: '📉' },
  { id: 'TRG-008', type: 'LATERAL',   trigger: 'Product Switch',             channel: 'GUI / Branch',                  requiresApproval: true,  autoTriggered: false, condition: 'Customer requests switch to same-tier product (e.g. Cashback ↔ Rewards)',               color: '#3563d4', icon: '🔀' },
]

// ── VALIDATION RULES ────────────────────────────────────────────────────
export const validationRules = [
  { id: 'VAL-001', rule: 'Account Status Check',        detail: 'Account must be NORMAL or DELINQUENT (L1 only). SUSPENDED, CHARGED_OFF, CLOSED accounts cannot migrate.',           severity: 'BLOCK',   icon: '🛡️' },
  { id: 'VAL-002', rule: 'Outstanding Balance Check',    detail: 'No migration if outstanding balance exceeds new product credit limit (for downgrade scenarios).',                   severity: 'BLOCK',   icon: '💰' },
  { id: 'VAL-003', rule: 'Minimum Tenure',               detail: 'Account must have been active ≥ 6 months before first product change is permitted.',                               severity: 'BLOCK',   icon: '📅' },
  { id: 'VAL-004', rule: 'Cooling Period',                detail: 'Minimum 12 months between consecutive product changes on the same account.',                                       severity: 'BLOCK',   icon: '⏳' },
  { id: 'VAL-005', rule: 'Credit Score Eligibility',      detail: 'For upgrade: I-Score must meet target product minimum score (typically ≥ 650 for Gold, ≥ 750 for Platinum).',       severity: 'BLOCK',   icon: '📊' },
  { id: 'VAL-006', rule: 'Income Verification',           detail: 'For upgrade to secured products: verified income must meet minimum threshold for target product.',                  severity: 'BLOCK',   icon: '🏦' },
  { id: 'VAL-007', rule: 'Pending Transactions',          detail: 'No pending authorizations, disputes, or chargebacks allowed during migration window.',                             severity: 'WARNING', icon: '⚠️' },
  { id: 'VAL-008', rule: 'Cycle Timing',                  detail: 'Migration should occur within first 5 days after cycle-end (statement cut). Mid-cycle migration triggers prorated interest.', severity: 'WARNING', icon: '📆' },
  { id: 'VAL-009', rule: 'Maker-Checker Approval',        detail: 'Manual upgrades/downgrades require Checker approval within 24 hours or request expires.',                          severity: 'BLOCK',   icon: '✅' },
  { id: 'VAL-010', rule: 'KYC Recertification',           detail: 'If upgrading from unsecured to secured or across schemes, KYC documents must be current (< 12 months).',           severity: 'BLOCK',   icon: '📋' },
]

// ── BALANCE COMPONENT MIGRATION ─────────────────────────────────────────
export const balanceMigration = {
  description: 'All balance components are transferred from the old product to the new product at the exact migration timestamp. No balance is lost or created during migration.',
  components: [
    { component: 'Purchase Balance',       action: 'TRANSFER',   detail: 'Moved to new product purchase component at face value. Interest rate changes to new product rate from migration date.',                          color: '#3563d4' },
    { component: 'Cash Advance Balance',   action: 'TRANSFER',   detail: 'Moved to new product cash advance component. Existing interest continues until paid; new rate applies to future transactions.',                   color: '#7c3aed' },
    { component: 'Instalment Balance',     action: 'TRANSFER',   detail: 'Active instalment plans preserved with original terms (amount, rate, tenor). New plans use new product parameters.',                              color: '#d97706' },
    { component: 'Interest Accrued',       action: 'CRYSTALLIZE', detail: 'Accrued but unposted interest calculated at old product rate up to migration date, posted as a single entry, then new rate applies.',            color: '#dc2626' },
    { component: 'Fees Accrued',           action: 'CRYSTALLIZE', detail: 'Any pending fees (annual, monthly) prorated to migration date and posted. New product fee schedule applies from migration.',                     color: '#ea580c' },
    { component: 'Minimum Payment Due',    action: 'RECALCULATE', detail: 'If mid-cycle, min payment recalculated using new product parameters on next statement. Current cycle min-pay remains unchanged.',                color: '#16a34a' },
    { component: 'Overlimit Amount',       action: 'EVALUATE',    detail: 'If new limit is lower and current balance exceeds it, overlimit flag set. Customer notified and given 30-day resolution window.',                color: '#f87171' },
    { component: 'Surplus / Credit Balance', action: 'TRANSFER', detail: 'Credit balance transferred directly. New product surplus handling policy applies from migration date.',                                           color: '#4ade80' },
  ],
  workedExample: {
    customer: 'Sarah Ibrahim',
    fromProduct: 'Visa Classic Unsecure',
    toProduct: 'Visa Gold Secure',
    migrationDate: '2026-04-02',
    components: [
      { component: 'Purchases',      oldBalance: 8500,  transferred: 8500,  note: '1:1 transfer' },
      { component: 'Cash Advance',   oldBalance: 2000,  transferred: 2000,  note: '1:1 transfer, rate changes from 3.5% to 3.0%' },
      { component: 'Instalments',    oldBalance: 5000,  transferred: 5000,  note: '12-month plan at 1.5% — terms preserved' },
      { component: 'Accrued Interest', oldBalance: 142,  transferred: 142,  note: 'Crystallized at old rate and posted' },
      { component: 'Pending Fees',   oldBalance: 25,    transferred: 25,    note: 'Prorated annual fee posted' },
      { component: 'Total',          oldBalance: 15667, transferred: 15667, note: 'Zero-sum verification passed ✓' },
    ],
  },
}

// ── INTEREST RECALCULATION ──────────────────────────────────────────────
export const interestRecalculation = {
  description: 'Interest is split at the migration boundary. Old product rates apply up to the migration date; new product rates apply from the migration date onward.',
  steps: [
    { step: 1, label: 'Accrual Cutoff',           detail: 'Stop daily accrual under old product rate at 23:59:59 on migration date eve.',                                        icon: '✂️', color: '#dc2626' },
    { step: 2, label: 'Crystallize Old Interest',  detail: 'Calculate and post all accrued interest at old product rates as a single journal entry.',                             icon: '💎', color: '#7c3aed' },
    { step: 3, label: 'Rate Switch',               detail: 'Apply new product interest rate table from 00:00:00 on migration date. Per-component rates updated in real-time.',    icon: '🔄', color: '#3563d4' },
    { step: 4, label: 'Grace Period Reset',         detail: 'Grace period for purchases recalculated using new product rules. Cash advance grace (typically none) unchanged.',      icon: '⏱️', color: '#16a34a' },
    { step: 5, label: 'Compounding Method',         detail: 'If compounding method differs between products, new method applies from migration date. Backlog uses old method.',     icon: '📐', color: '#d97706' },
    { step: 6, label: 'Statement Prorating',        detail: 'If mid-cycle, statement shows two rate sections: pre-migration and post-migration with clear line items.',            icon: '📄', color: '#ea580c' },
  ],
  rateComparison: [
    { component: 'Purchase',      classic: '2.25%', gold: '1.99%', platinum: '1.75%' },
    { component: 'Cash Advance',  classic: '3.50%', gold: '3.00%', platinum: '2.75%' },
    { component: 'Instalment',    classic: '1.50%', gold: '1.25%', platinum: '1.00%' },
    { component: 'Late Payment',  classic: '4.00%', gold: '3.75%', platinum: '3.50%' },
  ],
}

// ── FEE AND COMMISSION TRANSITION ───────────────────────────────────────
export const feeTransition = {
  description: 'Fees are prorated at the migration boundary. Old product fees stop; new product fee schedule activates.',
  rules: [
    { id: 'FEE-001', rule: 'Annual Fee Prorating',         detail: 'Old annual fee prorated to migration date (refund remaining). New annual fee charged from migration date, prorated to cycle end.',                  color: '#3563d4' },
    { id: 'FEE-002', rule: 'Monthly Maintenance Fee',      detail: 'Current month fee kept at old rate. New rate applies from next billing cycle.',                                                                     color: '#7c3aed' },
    { id: 'FEE-003', rule: 'Waiver Transfer',              detail: 'Existing fee waivers DO NOT transfer. Customer must re-qualify under new product conditions.',                                                      color: '#dc2626' },
    { id: 'FEE-004', rule: 'Commission Rates',             detail: 'Transaction-based commissions (ATM, FX, POS) immediately switch to new product schedule.',                                                         color: '#d97706' },
    { id: 'FEE-005', rule: 'Penalty Rates',                detail: 'Penalty amounts for future violations use new product schedule. Outstanding penalties from old product preserved.',                                 color: '#ea580c' },
    { id: 'FEE-006', rule: 'Upgrade Fee',                  detail: 'Configurable one-time upgrade/downgrade fee (₤0–₤500). Can be waived per campaign. Charged at migration.',                                        color: '#16a34a' },
    { id: 'FEE-007', rule: 'Card Issuance Fee',            detail: 'New physical card issuance fee charged if card number changes (cross-scheme). Waived for same-scheme upgrades.',                                    color: '#0891b2' },
  ],
  workedAnnualFee: {
    oldProduct: 'Visa Classic',
    newProduct: 'Visa Gold',
    oldAnnualFee: 350,
    newAnnualFee: 750,
    daysUsedOld: 90,
    daysRemainingOld: 275,
    prorateFactor: 0.753,
    refundAmount: 263,
    prorateNewFactor: 0.753,
    chargeNewAmount: 565,
    netImpact: 302,
  },
}

// ── NUMBER RETENTION ────────────────────────────────────────────────────
export const numberRetention = {
  rules: [
    { scenario: 'Same Scheme Upgrade/Downgrade',    cardNumberRetained: true,  accountNumberRetained: true,  binChange: false, newCardIssued: true,  note: 'Same PAN, new expiry + CVV. Physical card reissued with new product branding.',                  color: '#16a34a', icon: '✅' },
    { scenario: 'Cross-Scheme Migration',            cardNumberRetained: false, accountNumberRetained: true,  binChange: true,  newCardIssued: true,  note: 'New PAN under target scheme BIN. Account number preserved. Old PAN deactivated after 30-day overlap.', color: '#d97706', icon: '🔄' },
    { scenario: 'Secured ↔ Unsecured Switch',        cardNumberRetained: false, accountNumberRetained: true,  binChange: true,  newCardIssued: true,  note: 'Different BIN range required. Account number retained. Collateral linkage added/removed.',         color: '#7c3aed', icon: '🔐' },
    { scenario: 'Supplementary Card Handling',        cardNumberRetained: true,  accountNumberRetained: true,  binChange: false, newCardIssued: true,  note: 'All supplementary cards migrate with primary. Limits recalculated under new product.',              color: '#3563d4', icon: '👥' },
  ],
  overlapPolicy: {
    duration: '30 days',
    description: 'When PAN changes (cross-scheme), old card remains active for 30 days for recurring payment migration. Old card accepts only existing recurring charges during overlap.',
  },
}

// ── AUDIT TRAIL ─────────────────────────────────────────────────────────
export const auditTrail = {
  retentionPeriod: '7 years (per CBE regulatory requirement)',
  fields: [
    { field: 'migration_id',           type: 'UUID',       description: 'Unique identifier for this migration event' },
    { field: 'account_ref',            type: 'VARCHAR(20)', description: 'Account reference number' },
    { field: 'card_pan_old',           type: 'VARCHAR(19)', description: 'Old card PAN (masked for display)' },
    { field: 'card_pan_new',           type: 'VARCHAR(19)', description: 'New card PAN (masked for display)' },
    { field: 'product_from',           type: 'VARCHAR(50)', description: 'Source product code + name' },
    { field: 'product_to',             type: 'VARCHAR(50)', description: 'Target product code + name' },
    { field: 'migration_type',         type: 'ENUM',        description: 'UPGRADE / DOWNGRADE / LATERAL' },
    { field: 'trigger_type',           type: 'VARCHAR(30)', description: 'Trigger that initiated the migration' },
    { field: 'initiated_by',           type: 'VARCHAR(50)', description: 'User ID of maker / SYSTEM for auto-triggers' },
    { field: 'approved_by',            type: 'VARCHAR(50)', description: 'User ID of checker (null if auto-approved)' },
    { field: 'migration_timestamp',    type: 'TIMESTAMP',   description: 'Exact date/time of migration execution' },
    { field: 'balance_snapshot_json',  type: 'JSONB',       description: 'Full balance component snapshot at migration' },
    { field: 'interest_crystallized',  type: 'DECIMAL',     description: 'Interest amount crystallized and posted' },
    { field: 'fees_prorated',          type: 'DECIMAL',     description: 'Net fee adjustment (refund − new charge)' },
    { field: 'old_limit',              type: 'DECIMAL',     description: 'Credit limit before migration' },
    { field: 'new_limit',              type: 'DECIMAL',     description: 'Credit limit after migration' },
    { field: 'status',                 type: 'ENUM',        description: 'PENDING / APPROVED / EXECUTED / ROLLED_BACK / FAILED' },
    { field: 'rollback_reason',        type: 'TEXT',        description: 'Reason for rollback (null if successful)' },
  ],
  sampleEntries: [
    { id: 'MIG-2026-001', account: 'ACC-2026-042', from: 'Visa Classic', to: 'Visa Gold', type: 'UPGRADE', initiatedBy: 'maker.ahmed', approvedBy: 'checker.mohamed', timestamp: '2026-04-02 10:30:00', status: 'EXECUTED', balanceTransferred: 15667, interestCrystallized: 142, feesProrated: -302 },
    { id: 'MIG-2026-002', account: 'ACC-2026-108', from: 'MC Gold', to: 'MC World Elite', type: 'UPGRADE', initiatedBy: 'SYSTEM', approvedBy: null, timestamp: '2026-04-02 00:01:00', status: 'EXECUTED', balanceTransferred: 22340, interestCrystallized: 285, feesProrated: -450 },
    { id: 'MIG-2026-003', account: 'ACC-2026-215', from: 'Visa Gold', to: 'Visa Classic', type: 'DOWNGRADE', initiatedBy: 'maker.sarah', approvedBy: 'checker.mohamed', timestamp: '2026-04-01 14:20:00', status: 'ROLLED_BACK', balanceTransferred: 0, interestCrystallized: 0, feesProrated: 0 },
  ],
}

// ── ROLLBACK PROCEDURES ─────────────────────────────────────────────────
export const rollbackProcedures = {
  rollbackWindow: '24 hours post-execution (configurable per product)',
  conditions: [
    { id: 'RB-001', condition: 'Validation Failure Post-Commit',   detail: 'If a deferred validation check fails after migration commit (e.g. KYC rejected by compliance), automatic rollback triggered.',   color: '#dc2626', icon: '🛡️' },
    { id: 'RB-002', condition: 'Customer Request (within window)',  detail: 'Customer can request reversal within 24 hours if no new transactions posted on new product.',                                  color: '#d97706', icon: '👤' },
    { id: 'RB-003', condition: 'System Error / Partial Failure',    detail: 'If balance migration, interest posting, or fee prorating fails mid-transaction, entire migration rolls back atomically.',      color: '#7f1d1d', icon: '💥' },
    { id: 'RB-004', condition: 'Checker Rejection',                 detail: 'If Checker rejects a Maker-initiated migration before execution, request cancelled — no rollback needed.',                    color: '#3563d4', icon: '❌' },
  ],
  steps: [
    { step: 1, label: 'Freeze Account',                    detail: 'Temporarily freeze all transactions on the account (both old and new product context).' },
    { step: 2, label: 'Reverse Fee Adjustments',           detail: 'Reverse prorated fee refund and new fee charge. Reinstate old product fee schedule.' },
    { step: 3, label: 'Reverse Interest Crystallization',  detail: 'Reverse the crystallized interest posting. Reactivate old product interest accrual.' },
    { step: 4, label: 'Restore Balance Components',        detail: 'Move all components back to old product structure. Verify zero-sum integrity.' },
    { step: 5, label: 'Restore Product Parameters',        detail: 'Relink account to old product: limits, rates, fee schedule, grace period rules.' },
    { step: 6, label: 'Card Management',                   detail: 'If new card issued: deactivate new card, reactivate old card. If same PAN: update product branding flag.' },
    { step: 7, label: 'Unfreeze & Notify',                 detail: 'Unfreeze account. Send customer notification of reversal. Create audit record with ROLLED_BACK status.' },
  ],
}

// ── API / GUI SPECIFICATIONS ────────────────────────────────────────────
export const apiSpecs = [
  { method: 'POST',   endpoint: '/api/v1/migrations',                description: 'Initiate a product migration request (Maker)',      auth: 'MAKER',      payload: '{ accountRef, targetProductId, migrationType, triggerId, notes }',       response: '201: { migrationId, status: PENDING }',         color: '#16a34a' },
  { method: 'PUT',    endpoint: '/api/v1/migrations/{id}/approve',   description: 'Approve a pending migration (Checker)',              auth: 'CHECKER',    payload: '{ approvalNote }',                                                       response: '200: { migrationId, status: APPROVED }',        color: '#3563d4' },
  { method: 'PUT',    endpoint: '/api/v1/migrations/{id}/reject',    description: 'Reject a pending migration (Checker)',               auth: 'CHECKER',    payload: '{ rejectionReason }',                                                    response: '200: { migrationId, status: REJECTED }',        color: '#dc2626' },
  { method: 'POST',   endpoint: '/api/v1/migrations/{id}/execute',   description: 'Execute an approved migration',                     auth: 'SYSTEM',     payload: '{ executionTimestamp }',                                                 response: '200: { migrationId, status: EXECUTED, balanceSnapshot }', color: '#7c3aed' },
  { method: 'POST',   endpoint: '/api/v1/migrations/{id}/rollback',  description: 'Rollback an executed migration (within window)',     auth: 'ADMIN',      payload: '{ rollbackReason }',                                                     response: '200: { migrationId, status: ROLLED_BACK }',     color: '#d97706' },
  { method: 'GET',    endpoint: '/api/v1/migrations/{id}',           description: 'Get migration details and full audit record',        auth: 'VIEWER',     payload: null,                                                                     response: '200: { full migration object with balance snapshot }', color: '#0891b2' },
  { method: 'GET',    endpoint: '/api/v1/migrations?accountRef=X',   description: 'List migrations for an account (history)',           auth: 'VIEWER',     payload: null,                                                                     response: '200: [array of migration records]',              color: '#0891b2' },
  { method: 'GET',    endpoint: '/api/v1/migrations/eligible/{acct}', description: 'Check upgrade/downgrade eligibility for an account', auth: 'VIEWER',     payload: null,                                                                     response: '200: { eligible: true, products: [...], validationResults: [...] }', color: '#16a34a' },
]

export const guiScreens = [
  { screen: 'Product Migration Initiation',   description: 'Maker selects account → system runs eligibility check → displays eligible products → Maker selects target → system shows impact preview (balance, fee, interest changes) → Maker confirms → request submitted for Checker approval.', role: 'MAKER', color: '#16a34a', icon: '📝' },
  { screen: 'Migration Approval Queue',        description: 'Checker views pending migration requests with full impact analysis → approve/reject with notes → executed migrations appear in audit log.', role: 'CHECKER', color: '#3563d4', icon: '✅' },
  { screen: 'Migration Impact Preview',        description: 'Side-by-side comparison: old product vs new product parameters (limits, rates, fees). Balance migration preview with exact amounts. Fee prorating calculation. Interest rate change summary.', role: 'ALL', color: '#7c3aed', icon: '👁️' },
  { screen: 'Migration History & Audit',       description: 'Full history of all migrations for an account. Each entry shows balance snapshot, fee adjustments, interest crystallization, status changes, and rollback details if applicable.', role: 'ALL', color: '#d97706', icon: '📋' },
]
