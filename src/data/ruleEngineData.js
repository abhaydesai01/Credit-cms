// ── CONDITION TYPES ─────────────────────────────────────────────────────
export const conditionTypes = [
  { id: 'MCC',          category: 'Merchant',     name: 'Merchant Category Code',     operators: ['IN', 'NOT_IN', 'RANGE'],        examples: ['5411 (Grocery)', '5912 (Pharmacy)', '5999 (Misc Retail)'],   color: '#16a34a', icon: '🏪' },
  { id: 'COUNTRY',      category: 'Geography',    name: 'Country Code (ISO 3166)',     operators: ['IN', 'NOT_IN', 'EQUALS'],       examples: ['EG (Egypt)', 'AE (UAE)', 'US, GB (High-risk list)'],         color: '#3563d4', icon: '🌍' },
  { id: 'CURRENCY',     category: 'Geography',    name: 'Transaction Currency',        operators: ['IN', 'NOT_IN', 'EQUALS'],       examples: ['EGP', 'USD', 'EUR', 'GBP'],                                 color: '#0891b2', icon: '💱' },
  { id: 'PRODUCT',      category: 'Card',         name: 'Card Product Type',           operators: ['IN', 'NOT_IN'],                 examples: ['Visa Classic', 'MC Gold', 'Visa Platinum'],                 color: '#7c3aed', icon: '💳' },
  { id: 'TXN_TYPE',     category: 'Transaction',  name: 'Transaction Type',            operators: ['IN', 'NOT_IN'],                 examples: ['PURCHASE', 'CASH_ADVANCE', 'TRANSFER', 'REFUND'],           color: '#d97706', icon: '📋' },
  { id: 'CHANNEL',      category: 'Transaction',  name: 'Acquirer Channel',            operators: ['IN', 'NOT_IN'],                 examples: ['POS', 'ATM', 'ECOM', 'MOTO', 'CONTACTLESS'],                color: '#ea580c', icon: '📡' },
  { id: 'AMOUNT',       category: 'Financial',    name: 'Transaction Amount',          operators: ['GT', 'LT', 'GTE', 'LTE', 'BETWEEN', 'EQUALS'], examples: ['> ₤5,000', '< ₤100', 'BETWEEN ₤1,000–₤10,000'], color: '#dc2626', icon: '💰' },
  { id: 'ISO_FIELD',    category: 'ISO 8583',     name: 'ISO Message Element',         operators: ['EQUALS', 'IN', 'REGEX', 'CONTAINS'],  examples: ['Field 22 (POS Entry Mode)', 'Field 25 (POS Condition)'], color: '#64748b', icon: '📦' },
  { id: 'CUSTOMER',     category: 'Profile',      name: 'Customer Attribute',          operators: ['EQUALS', 'IN', 'GT', 'LT'],    examples: ['Age > 60', 'VIP = true', 'Nationality IN [EG, SA]'],        color: '#f59e0b', icon: '👤' },
  { id: 'TIME',         category: 'Temporal',     name: 'Time Window',                 operators: ['BETWEEN', 'DAY_OF_WEEK', 'HOUR_RANGE'], examples: ['22:00–06:00 (Night)', 'Weekend only', 'Public holidays'],  color: '#8b5cf6', icon: '🕐' },
]

// ── THRESHOLD TYPES ─────────────────────────────────────────────────────
export const thresholdTypes = [
  { id: 'COUNT_DAILY',     name: 'Daily Count',           unit: 'transactions/day',   description: 'Max transactions per card per calendar day',          example: '≤ 10 txns/day',            color: '#16a34a' },
  { id: 'COUNT_MONTHLY',   name: 'Monthly Count',         unit: 'transactions/month', description: 'Max transactions per card per billing cycle',          example: '≤ 100 txns/month',         color: '#3563d4' },
  { id: 'AMOUNT_DAILY',    name: 'Daily Amount',          unit: '₤/day',              description: 'Max aggregate spend per card per calendar day',        example: '≤ ₤50,000/day',            color: '#7c3aed' },
  { id: 'AMOUNT_MONTHLY',  name: 'Monthly Amount',        unit: '₤/month',            description: 'Max aggregate spend per card per billing cycle',       example: '≤ ₤500,000/month',         color: '#d97706' },
  { id: 'VELOCITY_HOURLY', name: 'Hourly Velocity',       unit: 'transactions/hour',  description: 'Max transactions in a rolling 60-minute window',       example: '≤ 5 txns/hour',            color: '#dc2626' },
  { id: 'SINGLE_TXN',     name: 'Single Transaction',    unit: '₤/txn',              description: 'Max amount for a single transaction',                 example: '≤ ₤200,000/txn',           color: '#ea580c' },
  { id: 'CUMUL_MERCHANT',  name: 'Merchant Cumulative',   unit: '₤/merchant/day',     description: 'Max spend at a single merchant per day',               example: '≤ ₤20,000/merchant/day',   color: '#0891b2' },
]

// ── SEGMENTATION ────────────────────────────────────────────────────────
export const segmentation = [
  { id: 'DOMESTIC',      name: 'Domestic',        description: 'Transaction within issuing country (Egypt)',                          pair: 'INTERNATIONAL', color: '#16a34a', icon: '🏠' },
  { id: 'INTERNATIONAL', name: 'International',   description: 'Transaction outside issuing country',                                 pair: 'DOMESTIC',      color: '#3563d4', icon: '✈️' },
  { id: 'ON_US',         name: 'On-Us',           description: 'Acquirer and issuer are the same institution',                        pair: 'OFF_US',        color: '#7c3aed', icon: '🏦' },
  { id: 'OFF_US',        name: 'Off-Us',          description: 'Acquirer is a different institution from issuer',                     pair: 'ON_US',         color: '#d97706', icon: '🔗' },
  { id: 'ECOM',          name: 'E-Commerce',      description: 'Card-not-present online transaction',                                pair: 'POS_PRESENT',   color: '#dc2626', icon: '🛒' },
  { id: 'POS_PRESENT',   name: 'Card Present',    description: 'Physical card present at point-of-sale terminal',                    pair: 'ECOM',          color: '#16a34a', icon: '🏪' },
]

// ── RULE ACTIONS ────────────────────────────────────────────────────────
export const ruleActions = [
  { id: 'DECLINE',       name: 'Decline',              description: 'Reject transaction with configured response code',                                      severity: 'HIGH',   responseCode: '05 (Do Not Honor)',          color: '#dc2626', icon: '❌' },
  { id: 'FLAG',          name: 'Flag for Review',      description: 'Allow transaction but route to fraud analysis queue for manual review',                  severity: 'MEDIUM', responseCode: '00 (Approved)',               color: '#d97706', icon: '🚩' },
  { id: 'SURCHARGE',     name: 'Apply Surcharge',      description: 'Allow transaction with additional fee applied (e.g. international surcharge)',           severity: 'LOW',    responseCode: '00 (Approved + Fee)',         color: '#7c3aed', icon: '💰' },
  { id: 'FRAUD_QUEUE',   name: 'Route to Fraud Queue', description: 'Hold transaction in pending state and route to real-time fraud team for immediate review', severity: 'HIGH',   responseCode: '85 (Hold - Call)',            color: '#7f1d1d', icon: '🔒' },
  { id: 'LIMIT_REDUCE',  name: 'Temporary Limit Cut',  description: 'Reduce available credit limit by configured percentage until review',                   severity: 'MEDIUM', responseCode: 'N/A (post-auth)',             color: '#ea580c', icon: '📉' },
  { id: 'NOTIFY',        name: 'Real-Time Alert',      description: 'Allow transaction but send immediate SMS/push notification to cardholder',               severity: 'LOW',    responseCode: '00 (Approved + Alert)',       color: '#0891b2', icon: '📱' },
  { id: 'OTP_STEP_UP',   name: 'OTP Step-Up',          description: 'Request additional OTP verification before completing transaction',                      severity: 'MEDIUM', responseCode: '1A (Strong Auth Required)',   color: '#16a34a', icon: '🔐' },
  { id: 'BLOCK_CARD',    name: 'Block Card',           description: 'Decline transaction and immediately block card pending investigation',                   severity: 'CRITICAL', responseCode: '14 (Invalid Card)',        color: '#450a0a', icon: '⛔' },
]

// ── PRIORITY & CONFLICT RESOLUTION ──────────────────────────────────────
export const priorityLogic = {
  description: 'Rules are evaluated in priority order (lower number = higher priority). When multiple rules match, the conflict resolution engine determines the final action.',
  priorityLevels: [
    { level: 1, name: 'Regulatory / Compliance',  examples: 'OFAC sanctions, CBE mandated limits, PCI-DSS requirements',       color: '#dc2626', overridable: false },
    { level: 2, name: 'Fraud Prevention',          examples: 'Velocity checks, geo-anomaly, device fingerprint mismatch',      color: '#ea580c', overridable: false },
    { level: 3, name: 'Risk Management',           examples: 'Credit limit, overlimit policy, delinquency-based restrictions', color: '#d97706', overridable: true  },
    { level: 4, name: 'Product Rules',             examples: 'Product-specific MCC blocks, channel restrictions',              color: '#7c3aed', overridable: true  },
    { level: 5, name: 'Business Rules',            examples: 'Surcharges, FX markup, reward multipliers',                      color: '#3563d4', overridable: true  },
    { level: 6, name: 'Customer Preferences',      examples: 'Self-imposed limits, channel preferences, spend alerts',         color: '#16a34a', overridable: true  },
  ],
  conflictResolution: [
    { strategy: 'Most Restrictive Wins',  detail: 'When two rules of equal priority conflict, the more restrictive action prevails (DECLINE > FLAG > SURCHARGE > NOTIFY).',   default: true  },
    { strategy: 'First Match',            detail: 'Evaluate rules in priority order; first matching rule determines action. Remaining rules not evaluated (performance mode).', default: false },
    { strategy: 'Aggregate Actions',      detail: 'All matching rules execute; actions are combined (e.g. SURCHARGE + NOTIFY). Contradictory actions resolved by priority.',     default: false },
  ],
}

// ── RULE EVALUATION FLOW ────────────────────────────────────────────────
export const evaluationFlow = [
  { step: 1, label: 'Parse ISO Message',         detail: 'Extract all relevant fields from ISO 8583 message (PAN, amount, MCC, country, channel, etc.)',                          timing: '< 1ms',    icon: '📦', color: '#3563d4' },
  { step: 2, label: 'Load Active Ruleset',        detail: 'Fetch applicable rules based on card product, scheme, and current effective date. Rules cached in memory.',              timing: '< 1ms',    icon: '📋', color: '#7c3aed' },
  { step: 3, label: 'Segmentation Classification', detail: 'Classify transaction: domestic/international, on-us/off-us, card-present/card-not-present.',                          timing: '< 0.5ms',  icon: '🏷️', color: '#16a34a' },
  { step: 4, label: 'Condition Evaluation',       detail: 'Evaluate each rule condition against transaction attributes. Short-circuit on first false condition per rule.',          timing: '1–5ms',    icon: '⚙️', color: '#d97706' },
  { step: 5, label: 'Threshold Check',            detail: 'Query velocity counters (Redis) for count/amount thresholds. Atomic increment-and-check.',                              timing: '1–3ms',    icon: '📊', color: '#ea580c' },
  { step: 6, label: 'Score Aggregation',          detail: 'Aggregate risk scores from all matching rules. Weight by priority level and confidence.',                                timing: '< 0.5ms',  icon: '🎯', color: '#dc2626' },
  { step: 7, label: 'Conflict Resolution',        detail: 'Apply conflict resolution strategy. Determine final action(s) from all matched rules.',                                 timing: '< 0.5ms',  icon: '⚖️', color: '#7f1d1d' },
  { step: 8, label: 'Action Execution',           detail: 'Execute final action: respond to acquirer, queue for review, apply surcharge, send alert, or block card.',               timing: '< 1ms',    icon: '🎬', color: '#0891b2' },
  { step: 9, label: 'Audit Logging',              detail: 'Log full evaluation trace: rules evaluated, conditions matched/failed, final decision, timing metrics.',                 timing: '< 1ms',    icon: '📝', color: '#64748b' },
]

// ── RULE VERSIONING ─────────────────────────────────────────────────────
export const versioningSpec = {
  description: 'Every rule maintains a full version history. Only one version is active at any time. Versions have explicit effective date ranges for scheduling.',
  fields: [
    { field: 'version_id',     type: 'INT',        description: 'Auto-incrementing version number' },
    { field: 'rule_id',        type: 'UUID',        description: 'Parent rule identifier (immutable)' },
    { field: 'effective_from', type: 'TIMESTAMP',   description: 'Date/time this version becomes active' },
    { field: 'effective_to',   type: 'TIMESTAMP',   description: 'Date/time this version expires (null = no expiry)' },
    { field: 'status',         type: 'ENUM',        description: 'DRAFT | PENDING_APPROVAL | ACTIVE | EXPIRED | ARCHIVED' },
    { field: 'created_by',     type: 'VARCHAR(50)', description: 'User who created this version (Maker)' },
    { field: 'approved_by',    type: 'VARCHAR(50)', description: 'User who approved this version (Checker)' },
    { field: 'change_summary', type: 'TEXT',        description: 'Description of what changed in this version' },
    { field: 'rollback_to',    type: 'INT',         description: 'Previous version ID for instant rollback' },
  ],
  lifecycle: [
    { status: 'DRAFT',             nextStates: ['PENDING_APPROVAL', 'ARCHIVED'],  color: '#64748b', icon: '📝' },
    { status: 'PENDING_APPROVAL',  nextStates: ['ACTIVE', 'DRAFT'],               color: '#d97706', icon: '⏳' },
    { status: 'ACTIVE',            nextStates: ['EXPIRED', 'ARCHIVED'],            color: '#16a34a', icon: '✅' },
    { status: 'EXPIRED',           nextStates: ['ARCHIVED'],                       color: '#ea580c', icon: '⏰' },
    { status: 'ARCHIVED',          nextStates: [],                                 color: '#dc2626', icon: '🗄️' },
  ],
}

// ── SAMPLE RULES ────────────────────────────────────────────────────────
export const sampleRules = [
  { id: 'RL-001', name: 'International High Value',      priority: 2, status: 'ACTIVE',  conditions: 'COUNTRY NOT_IN [EG] AND AMOUNT > ₤10,000',                        action: 'FRAUD_QUEUE', segment: 'International', version: 3, effectiveFrom: '2026-01-01', color: '#dc2626' },
  { id: 'RL-002', name: 'ATM Velocity Check',            priority: 2, status: 'ACTIVE',  conditions: 'CHANNEL = ATM AND COUNT_DAILY > 5',                                action: 'DECLINE',     segment: 'All',            version: 2, effectiveFrom: '2025-11-15', color: '#ea580c' },
  { id: 'RL-003', name: 'Gambling MCC Block',             priority: 1, status: 'ACTIVE',  conditions: 'MCC IN [7995, 7800, 7801, 7802]',                                   action: 'DECLINE',     segment: 'All',            version: 1, effectiveFrom: '2025-06-01', color: '#7f1d1d' },
  { id: 'RL-004', name: 'E-Commerce OTP Step-Up',         priority: 3, status: 'ACTIVE',  conditions: 'CHANNEL = ECOM AND AMOUNT > ₤1,000',                                action: 'OTP_STEP_UP', segment: 'E-Commerce',     version: 5, effectiveFrom: '2026-02-01', color: '#16a34a' },
  { id: 'RL-005', name: 'International FX Surcharge',     priority: 5, status: 'ACTIVE',  conditions: 'CURRENCY NOT_IN [EGP] AND SEGMENT = INTERNATIONAL',                  action: 'SURCHARGE',   segment: 'International', version: 4, effectiveFrom: '2025-09-01', color: '#7c3aed' },
  { id: 'RL-006', name: 'Night-Time Large Transaction',   priority: 2, status: 'ACTIVE',  conditions: 'TIME BETWEEN 22:00–06:00 AND AMOUNT > ₤5,000',                       action: 'FLAG',        segment: 'All',            version: 2, effectiveFrom: '2026-01-15', color: '#d97706' },
  { id: 'RL-007', name: 'High-Risk Country Block',        priority: 1, status: 'ACTIVE',  conditions: 'COUNTRY IN [KP, IR, SY, CU] (OFAC List)',                             action: 'BLOCK_CARD',  segment: 'International', version: 1, effectiveFrom: '2025-01-01', color: '#450a0a' },
  { id: 'RL-008', name: 'Contactless Cumulative',         priority: 4, status: 'DRAFT',   conditions: 'CHANNEL = CONTACTLESS AND AMOUNT_DAILY > ₤5,000',                    action: 'NOTIFY',      segment: 'Domestic',       version: 1, effectiveFrom: '2026-05-01', color: '#0891b2' },
]

// ── GUI BUILDER CONCEPT ─────────────────────────────────────────────────
export const guiBuilder = {
  description: 'Visual drag-and-drop rule builder with condition blocks, logical operators, and action assignment. Supports nested AND/OR grouping with real-time syntax validation.',
  components: [
    { id: 'CONDITION_BLOCK', name: 'Condition Block',     desc: 'Draggable block representing a single condition (field + operator + value). Colour-coded by category.',     color: '#3563d4', icon: '🧩' },
    { id: 'LOGIC_GATE',      name: 'Logic Gate (AND/OR)', desc: 'Connect condition blocks with AND (all must match) or OR (any must match). Supports nested groups.',        color: '#16a34a', icon: '🔗' },
    { id: 'THRESHOLD_BLOCK', name: 'Threshold Block',     desc: 'Velocity/accumulation block with counter type, window, and limit value. Connects to Redis counters.',       color: '#d97706', icon: '📊' },
    { id: 'ACTION_BLOCK',    name: 'Action Block',        desc: 'Drop zone for rule action. One primary action + optional secondary (e.g. DECLINE + NOTIFY).',               color: '#dc2626', icon: '🎯' },
    { id: 'SEGMENT_FILTER',  name: 'Segment Filter',      desc: 'Pre-filter that scopes the rule to a segment (domestic/international, on-us/off-us).',                      color: '#7c3aed', icon: '🏷️' },
    { id: 'PREVIEW_PANEL',   name: 'Live Preview',        desc: 'Real-time pseudo-code / natural language translation of the visual rule. Auto-updates as blocks are added.', color: '#0891b2', icon: '👁️' },
  ],
  sampleVisual: {
    ruleName: 'International High-Value Night Transaction',
    blocks: [
      { type: 'SEGMENT', value: 'International' },
      { type: 'AND', children: [
        { type: 'CONDITION', field: 'AMOUNT', operator: '>', value: '₤10,000' },
        { type: 'CONDITION', field: 'TIME', operator: 'BETWEEN', value: '22:00–06:00' },
      ]},
      { type: 'OR', children: [
        { type: 'CONDITION', field: 'MCC', operator: 'IN', value: '6010, 6011 (Cash-like)' },
        { type: 'THRESHOLD', counter: 'COUNT_DAILY', operator: '>', value: '3' },
      ]},
      { type: 'ACTION', primary: 'FRAUD_QUEUE', secondary: 'NOTIFY' },
    ],
    pseudocode: 'IF segment = INTERNATIONAL\n  AND (amount > ₤10,000 AND time BETWEEN 22:00–06:00)\n  AND (MCC IN [6010, 6011] OR daily_count > 3)\nTHEN → FRAUD_QUEUE + NOTIFY cardholder',
  },
}

// ── SIMULATION / TESTING ────────────────────────────────────────────────
export const simulationSpec = {
  description: 'Rule testing environment that evaluates rules against historical or synthetic transactions without affecting production. Supports batch and single-transaction modes.',
  modes: [
    { id: 'SINGLE',    name: 'Single Transaction',  desc: 'Test one transaction against all active rules. Shows which rules fired, conditions matched/failed, and final action.',   color: '#16a34a', icon: '🎯' },
    { id: 'BATCH',     name: 'Batch Replay',         desc: 'Replay last N days of historical transactions against a new/modified rule to measure impact (false positive rate, catch rate).', color: '#3563d4', icon: '📊' },
    { id: 'SHADOW',    name: 'Shadow Mode',           desc: 'Deploy rule in shadow mode: evaluates every live transaction but takes no action. Results logged for analysis.',         color: '#7c3aed', icon: '👻' },
    { id: 'AB_TEST',   name: 'A/B Testing',           desc: 'Split traffic: 50% evaluated with new rule, 50% with old. Compare false positive and detection rates.',                color: '#d97706', icon: '🔬' },
  ],
  sampleResults: [
    { txnId: 'TXN-90001', amount: 15000, mcc: '5411', country: 'AE', channel: 'POS',   rulesEvaluated: 8, rulesFired: 2, finalAction: 'FLAG',        time: '4.2ms' },
    { txnId: 'TXN-90002', amount: 250,   mcc: '7995', country: 'EG', channel: 'ECOM',  rulesEvaluated: 8, rulesFired: 1, finalAction: 'DECLINE',     time: '2.1ms' },
    { txnId: 'TXN-90003', amount: 75000, mcc: '6011', country: 'KP', channel: 'ATM',   rulesEvaluated: 8, rulesFired: 3, finalAction: 'BLOCK_CARD',  time: '3.8ms' },
    { txnId: 'TXN-90004', amount: 500,   mcc: '5812', country: 'EG', channel: 'CTLS',  rulesEvaluated: 8, rulesFired: 0, finalAction: 'APPROVED',    time: '1.5ms' },
    { txnId: 'TXN-90005', amount: 8000,  mcc: '4511', country: 'GB', channel: 'ECOM',  rulesEvaluated: 8, rulesFired: 2, finalAction: 'OTP_STEP_UP', time: '3.1ms' },
  ],
}

// ── PERFORMANCE ─────────────────────────────────────────────────────────
export const performanceSpec = {
  slaTargets: [
    { metric: 'P50 Latency',   target: '< 5ms',    actual: '3.2ms',   status: 'PASS', color: '#16a34a' },
    { metric: 'P95 Latency',   target: '< 15ms',   actual: '8.7ms',   status: 'PASS', color: '#16a34a' },
    { metric: 'P99 Latency',   target: '< 30ms',   actual: '14.2ms',  status: 'PASS', color: '#16a34a' },
    { metric: 'Throughput',    target: '> 5,000 TPS', actual: '8,200 TPS', status: 'PASS', color: '#16a34a' },
    { metric: 'Rule Load Time', target: '< 50ms',   actual: '12ms',    status: 'PASS', color: '#16a34a' },
    { metric: 'Cache Hit Rate', target: '> 99%',    actual: '99.7%',   status: 'PASS', color: '#16a34a' },
  ],
  architecture: [
    { layer: 'Rule Cache',          tech: 'In-memory (JVM heap / WASM)',   detail: 'All active rules compiled and cached. Invalidation on rule change event.', icon: '⚡' },
    { layer: 'Velocity Counters',   tech: 'Redis Cluster (6-node)',        detail: 'Atomic INCR + EXPIRE for count/amount thresholds. Sliding window via sorted sets.', icon: '🔢' },
    { layer: 'Rule Compiler',       tech: 'AST → bytecode',               detail: 'Rules compiled to optimised decision trees. Short-circuit evaluation. Pre-compiled regex.', icon: '🔧' },
    { layer: 'Audit Stream',        tech: 'Kafka → Elasticsearch',        detail: 'Async audit logging. No impact on auth response time. 7-day hot, 90-day warm, 7-year cold.', icon: '📝' },
    { layer: 'Circuit Breaker',     tech: 'Resilience4j / Hystrix',       detail: 'If rule engine exceeds timeout (30ms), fallback to default allow + flag policy.', icon: '🛡️' },
  ],
}
