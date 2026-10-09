export interface JourneyStop {
  id: string;
  stepNum: string;
  node: string;
  detail: string;
  title: string;
  body: string;
  guard: string;
  side: 'near' | 'far';
  metric: string;
}

export interface ProjectLayout {
  viewBox: string;
  width: number;
  height: number;
  originX: number;
  originY: number;
  nodes: { x: number; y: number; w: number; h: number }[];
  wires: string[];
  lane: { axis: 'x' | 'y'; at: number; from: number; to: number; near: string; far: string };
  lock: [number, number];
  centre: [number, number];
  caption: string;
  note: string;
  accentColor: string;
}

export interface DedicatedProject {
  id: string;
  number: string;
  label: string;
  title: string;
  client: string;
  category: string;
  lede: string;
  result: string;
  stops: JourneyStop[];
  layout: ProjectLayout;
  businessRequirements: string;
  coreDeliverables: string[];
  techStack: string[];
}

export const DEDICATED_PROJECTS: Record<string, DedicatedProject> = {
  // 01: ACELT MOBILE (Vertical mobile-to-cloud split)
  'acelt-app': {
    id: 'acelt-app',
    number: '01',
    label: 'ACELT · ADAPTIVE LEARNING & EXAM OS',
    title: 'Offline resilience was the whole point.',
    client: 'Academic Certification Board',
    category: 'Cross-Platform Mobile Suite',
    lede: 'Students take high-stakes exams in areas with unstable internet. We engineered an offline-first Flutter mobile suite that caches the test encrypted on device so no student ever loses work mid-exam.',
    result: 'Over 10,000 students completed timed exams with zero exam session loss, even across rural 3G drops.',
    layout: {
      viewBox: '10 40 640 460',
      width: 640,
      height: 460,
      originX: 10,
      originY: 40,
      accentColor: '#6366F1', // Indigo
      nodes: [
        { x: 45, y: 70, w: 175, h: 68 },    // 01: Top Left
        { x: 45, y: 190, w: 175, h: 68 },   // 02: Mid Left
        { x: 45, y: 310, w: 175, h: 68 },   // 03: Bottom Left
        { x: 380, y: 260, w: 185, h: 70 },  // 04: Mid-Low Right
        { x: 380, y: 100, w: 185, h: 70 },  // 05: Top Right
      ],
      wires: [
        'M132.5 138 V190',
        'M132.5 258 V310',
        'M220 344 H290 Q380 344 380 295',
        'M472.5 260 V170',
      ],
      lane: {
        axis: 'x',
        at: 295,
        from: 50,
        to: 420,
        near: 'Student Mobile Device (Offline)',
        far: 'Examination Cloud Cluster',
      },
      lock: [295, 230],
      centre: [295, 220],
      caption: 'Offline-First Examination Flow',
      note: 'Encrypted on-device SQLite storage with automated background sync.',
    },
    stops: [
      {
        id: 'auth',
        stepNum: '01',
        node: 'Intake & Cache',
        detail: 'AES-256 local storage',
        title: 'Everything downloaded before the timer starts.',
        body: 'When the student signs in, all 50 questions and diagrams are saved encrypted into local phone storage. Once downloaded, the app needs no live internet connection to conduct the test.',
        guard: 'Zero connection drops: complete offline reliability.',
        side: 'near',
        metric: '< 42ms load',
      },
      {
        id: 'timer',
        stepNum: '02',
        node: 'Native Timer',
        detail: '60FPS · focus guard',
        title: 'Hardware timer, not a browser clock.',
        body: 'A native background thread manages the countdown clock. If the student tries to split-screen, take a screenshot, or switch apps, the system immediately flags the session.',
        guard: 'Anti-cheat lock: focus loss logs a timestamped warning.',
        side: 'near',
        metric: '60FPS UI',
      },
      {
        id: 'ledger',
        stepNum: '03',
        node: 'Answer Ledger',
        detail: 'zero lag between taps',
        title: 'Answers recorded in under 2 milliseconds.',
        body: 'Every choice is saved instantly to local memory with an immutable hash. The student navigates freely between questions with zero loading spinners or network lag.',
        guard: 'Instant response: no spinners between questions.',
        side: 'near',
        metric: '0.00s page lag',
      },
      {
        id: 'sync',
        stepNum: '04',
        node: 'Delta Sync',
        detail: 'cloud stream · retries',
        title: 'Silent background sync when Wi-Fi returns.',
        body: 'As soon as any network connectivity is detected, completed answers stream silently to the central cloud. If the signal drops again, the sync resumes right where it left off.',
        guard: 'Failover guarantee: retries automatically until verified.',
        side: 'far',
        metric: '100% delivered',
      },
      {
        id: 'grade',
        stepNum: '05',
        node: 'Instant Transcript',
        detail: 'normalized percentiles',
        title: 'Official score generated in 3 seconds.',
        body: 'The moment the test wraps up, cloud functions score the submission, verify integrity logs, and produce a tamper-proof PDF transcript with certified grades.',
        guard: 'Board certified: cryptographically signed results.',
        side: 'far',
        metric: '3.2s score',
      },
    ],
    businessRequirements: 'Engineer a scalable, low-latency mobile testing and learning ecosystem supporting timed examinations, secure offline question caching, student progress metrics, and automated score normalization without downtime.',
    coreDeliverables: [
      'Production Flutter iOS and Android applications with 60FPS fluid navigation',
      'Client-side examination engine with automated score calibration and timer guards',
      'Offline test caching with automatic synchronization on network reconnection',
      'Interactive community discussion feed and personal performance profiling',
    ],
    techStack: ['Flutter', 'Dart', 'Firebase', 'Cloud Firestore', 'Provider'],
  },

  // 02: ACELT ADMIN (Command-and-control horizontal proctor grid)
  'acelt-admin': {
    id: 'acelt-admin',
    number: '02',
    label: 'ACELT · CENTRAL OPERATIONS & SUPERVISOR SUITE',
    title: 'Supervising 1,400 sessions at once.',
    client: 'Academic Operations & Proctors',
    category: 'Administrative Operations CRM',
    lede: 'Large certification exams require strict invigilation. We built a central back-office operations console allowing proctors to manage question banks and monitor candidate streams in real time.',
    result: '1,420 simultaneous exam takers supervised with 99.4% integrity and zero proctor blind spots.',
    layout: {
      viewBox: '10 40 640 460',
      width: 640,
      height: 460,
      originX: 10,
      originY: 40,
      accentColor: '#0284C7', // Sky Blue
      nodes: [
        { x: 35, y: 110, w: 165, h: 70 },   // 01: Top Left
        { x: 235, y: 110, w: 170, h: 70 },  // 02: Top Mid
        { x: 440, y: 110, w: 165, h: 70 },  // 03: Top Right
        { x: 440, y: 290, w: 165, h: 70 },  // 04: Bottom Right
        { x: 235, y: 290, w: 170, h: 70 },  // 05: Bottom Mid
      ],
      wires: [
        'M200 145 H235',
        'M405 145 H440',
        'M522.5 180 V290',
        'M440 325 H405',
      ],
      lane: {
        axis: 'y',
        at: 235,
        from: 25,
        to: 625,
        near: 'Proctor & Administrator Workspace',
        far: 'Telemetry Ingestion & Telemetry Bus',
      },
      lock: [522.5, 235],
      centre: [320, 235],
      caption: 'Real-Time Proctor Supervision Flow',
      note: 'Role-based access control with live telemetry streams.',
    },
    stops: [
      {
        id: 'rbac',
        stepNum: '01',
        node: 'Role Access',
        detail: 'isolated proctor views',
        title: 'Proctors see their room, nothing else.',
        body: 'Invigilators log into isolated dashboards scoped to their assigned exam hall. A proctor cannot see unreleased test papers or examinees in other halls.',
        guard: 'Tenant isolation: confidential test banks stay locked.',
        side: 'near',
        metric: '100% RBAC scope',
      },
      {
        id: 'author',
        stepNum: '02',
        node: 'Question Authoring',
        detail: 'LaTeX · formula support',
        title: 'Rich question authoring with review gates.',
        body: 'Academic chairs compose complex multi-choice and equation questions with rich media. Changes must be approved by two department heads before going live.',
        guard: 'Quality gate: no unverified draft can enter an exam.',
        side: 'near',
        metric: '48 active banks',
      },
      {
        id: 'telemetry',
        stepNum: '03',
        node: 'Live Telemetry',
        detail: '1,420 connected streams',
        title: 'Every student heartbeat visible on one screen.',
        body: 'The dashboard ingests live pings from active devices every two seconds. Proctors see candidate battery levels, active questions, and connection health in real time.',
        guard: 'Instant visibility: 1.2s telemetry latency.',
        side: 'far',
        metric: '1,420 live nodes',
      },
      {
        id: 'flag',
        stepNum: '04',
        node: 'Anomaly Flags',
        detail: 'automated incident log',
        title: 'Incidents flagged automatically for review.',
        body: 'If a student loses window focus or disconnects unexpectedly, the system highlights the candidate tile in high-contrast peach and logs a timestamped incident.',
        guard: 'No manual scanning: system triages suspicious sessions.',
        side: 'far',
        metric: '99.4% integrity',
      },
      {
        id: 'matrix',
        stepNum: '05',
        node: 'Audit Matrix',
        detail: 'grade & session archive',
        title: 'Full accreditation records ready in 10 seconds.',
        body: 'When the exam finishes, the system exports cohort percentile distributions and an immutable audit log ready for formal university accreditation checks.',
        guard: 'Audit compliance: full historical record of every click.',
        side: 'far',
        metric: '< 10s export',
      },
    ],
    businessRequirements: 'A unified administrative back-office to author multi-tiered question banks, monitor real-time test completion velocities across active candidates, and enforce role-based access control.',
    coreDeliverables: [
      'Centralized web and desktop operations console with RBAC security',
      'Multi-format question bank authoring pipeline with rich media support',
      'Live session supervision dashboard with active test-taker telemetry',
      'Automated grade transcript generator with cohort analytical exports',
    ],
    techStack: ['Flutter Web', 'Firebase Auth', 'Realtime DB', 'Cloud Functions'],
  },

  // 03: VANTAGE REVENUE (Multi-source funnel convergence pipeline)
  'vantage-sales': {
    id: 'vantage-sales',
    number: '03',
    label: 'VANTAGE · COMMERCIAL REVENUE INTELLIGENCE OS',
    title: 'Ending the spreadsheet guessing game.',
    client: 'B2B Wholesale & Distribution Group',
    category: 'Revenue & Sales Analytics',
    lede: 'Fast-moving wholesale distributors lose thousands every month to unauthorized discounts and late reporting. We engineered a real-time Power BI revenue intelligence OS that forecasts billings with statistical confidence.',
    result: '+32% improvement in quarterly forecasting accuracy and $128,400 in prevented margin leakage.',
    layout: {
      viewBox: '10 40 640 460',
      width: 640,
      height: 460,
      originX: 10,
      originY: 40,
      accentColor: '#10B981', // Emerald
      nodes: [
        { x: 35, y: 90, w: 165, h: 68 },    // 01: Top Left Feed
        { x: 35, y: 280, w: 165, h: 68 },   // 02: Bottom Left Feed
        { x: 240, y: 185, w: 175, h: 72 },  // 03: Central Convergence Engine
        { x: 440, y: 90, w: 165, h: 68 },   // 04: Top Right (Forecast)
        { x: 440, y: 280, w: 165, h: 68 },  // 05: Bottom Right (Executive Dispatch)
      ],
      wires: [
        'M200 124 H220 Q240 124 240 185',
        'M200 314 H220 Q240 314 240 257',
        'M415 200 H430 Q440 200 440 124',
        'M522.5 158 V280',
      ],
      lane: {
        axis: 'x',
        at: 220,
        from: 50,
        to: 420,
        near: 'Raw Enterprise Feeds',
        far: 'DAX Tabular Analytical Core',
      },
      lock: [220, 220],
      centre: [320, 220],
      caption: 'Revenue Intelligence Pipeline',
      note: 'Direct ETL connector with automated margin defense rules.',
    },
    stops: [
      {
        id: 'etl',
        stepNum: '01',
        node: 'ERP Ingestion',
        detail: 'automated night sync',
        title: 'ERP, billing, and freight in one place.',
        body: 'Custom ETL connectors pull transactional receipts and shipping costs into a central analytical data warehouse. No more stitching together eight messy spreadsheets on Monday morning.',
        guard: 'Single source of truth: 100% reconciled daily.',
        side: 'far',
        metric: '$4.82M tracked',
      },
      {
        id: 'margin',
        stepNum: '02',
        node: 'Margin Defense',
        detail: 'leakage detection rules',
        title: 'Real-time alerts for profit leakage.',
        body: 'DAX statistical models calculate true profit margins after all freight and payment fees. If a sales rep applies discounts that drop gross profit below 40%, managers are notified immediately.',
        guard: 'Price defense: stops rogue sales discounting instantly.',
        side: 'far',
        metric: '41.2% margin',
      },
      {
        id: 'forecast',
        stepNum: '03',
        node: 'Predictive Model',
        detail: 'time-series ML curve',
        title: 'Next quarter revenue predicted with 94% accuracy.',
        body: 'Historical buying cycles and seasonal order books feed into predictive algorithms to give executive teams a reliable look ahead at upcoming cash flow.',
        guard: 'Financial clarity: forecasts stay within 3.2% of actuals.',
        side: 'far',
        metric: '+32% accuracy',
      },
      {
        id: 'matrix',
        stepNum: '04',
        node: 'SKU Leaderboard',
        detail: 'high vs low margin items',
        title: 'Isolate hero products from slow inventory.',
        body: 'Filter by channel or region to see exactly which product lines generate the highest net cash flow and which ones are tying up capital on warehouse shelves.',
        guard: 'Cash flow focus: tells buyers exactly what to order.',
        side: 'near',
        metric: '18.4% YoY lift',
      },
      {
        id: 'briefing',
        stepNum: '05',
        node: 'Mobile Briefing',
        detail: 'Monday 7 AM digest',
        title: 'Leadership briefed automatically every week.',
        body: 'Every Monday at 07:00 AM, directors receive an executive summary on mobile detailing week-on-week growth, top customer balances, and recommended inventory purchases.',
        guard: 'Zero latency: executives act on clean, current data.',
        side: 'near',
        metric: '100% automated',
      },
    ],
    businessRequirements: 'Replace slow, fragmented spreadsheet sales reports with an executive real-time business intelligence suite that models product SKU velocities, tracks regional gross margins, and forecasts quarterly revenue with statistical confidence.',
    coreDeliverables: [
      'Executive business intelligence dashboard with multi-source ETL pipelines',
      'Time-series predictive revenue forecasting model identifying margin leakage',
      'Product mix contribution matrix isolating high-margin sales drivers',
      'Automated scheduled executive briefings with drill-down metrics',
    ],
    techStack: ['Power BI', 'DAX', 'Python ETL', 'SQL Data Warehouse'],
  },

  // 04: TALENTPULSE HR (Branching matrix flow)
  'talentpulse-hr': {
    id: 'talentpulse-hr',
    number: '04',
    label: 'TALENTPULSE · ENTERPRISE WORKFORCE ANALYTICS',
    title: 'Spotting turnover before staff give notice.',
    client: 'Scaling Technology Enterprise (500+ Staff)',
    category: 'Workforce Intelligence OS',
    lede: 'Replacing senior team members costs thousands in recruiter fees and lost momentum. We engineered an attrition predictive model that detects retention risks 90 days before employees depart.',
    result: '18% drop in quarterly employee turnover and 8 critical senior engineering leaders retained.',
    layout: {
      viewBox: '10 40 640 460',
      width: 640,
      height: 460,
      originX: 10,
      originY: 40,
      accentColor: '#9333EA', // Purple
      nodes: [
        { x: 35, y: 195, w: 165, h: 70 },   // 01: Mid Left Intake
        { x: 235, y: 90, w: 170, h: 68 },   // 02: Top Mid Tenure
        { x: 235, y: 290, w: 170, h: 68 },  // 03: Bottom Mid Comp
        { x: 440, y: 110, w: 165, h: 68 },  // 04: Top Right Risk
        { x: 440, y: 270, w: 165, h: 68 },  // 05: Bottom Right Retention Plan
      ],
      wires: [
        'M200 215 H215 Q235 215 235 158',
        'M235 158 V290',
        'M405 124 H440',
        'M522.5 178 V270',
      ],
      lane: {
        axis: 'x',
        at: 215,
        from: 50,
        to: 420,
        near: 'People Ops Workspace',
        far: 'Anonymized Workforce ML Core',
      },
      lock: [215, 230],
      centre: [320, 230],
      caption: 'Workforce Retention Pipeline',
      note: 'Strict employee data privacy and compensation equity modeling.',
    },
    stops: [
      {
        id: 'hris',
        stepNum: '01',
        node: 'HRIS Ingestion',
        detail: 'privacy-shielded records',
        title: 'Payroll and tenure data anonymized on intake.',
        body: 'Connects directly to company payroll and performance review platforms while removing names and private identifiers to preserve employee trust and meet privacy standards.',
        guard: 'Privacy guaranteed: strictly role-level masked data.',
        side: 'far',
        metric: '642 staff',
      },
      {
        id: 'risk',
        stepNum: '02',
        node: 'Flight Risk AI',
        detail: 'scikit-learn classifier',
        title: 'Early warning signals 90 days ahead.',
        body: 'The model analyzes promotion intervals, tenure brackets, and team churn patterns to identify departments experiencing retention strain before formal resignation notices are handed in.',
        guard: 'Early intervention: gives managers time to retain key staff.',
        side: 'far',
        metric: '18% turnover cut',
      },
      {
        id: 'tenure',
        stepNum: '03',
        node: 'Tenure Health',
        detail: 'benchmarks by department',
        title: 'Compare retention rates across teams.',
        body: 'Senior leaders can see which divisions maintain high loyalty and which groups have bottlenecks, allowing for targeted organizational support.',
        guard: 'Objective management: data-driven team health tracking.',
        side: 'near',
        metric: '3.4 yrs median',
      },
      {
        id: 'equity',
        stepNum: '04',
        node: 'Pay Equity',
        detail: 'band alignment analysis',
        title: 'Spot and fix unfair salary discrepancies.',
        body: 'Visual scatter plots correlate employee compensation with years of experience and output ratings, flagging unfair wage disparities before they cause resentment.',
        guard: 'Pay transparency: 98% compensation band equity.',
        side: 'near',
        metric: '98% parity',
      },
      {
        id: 'action',
        stepNum: '05',
        node: 'Retention Plan',
        detail: 'actionable review alerts',
        title: 'Actionable guidance for executive reviews.',
        body: 'Generates specific recommendations—such as suggesting timely equity refresh grants or leveling adjustments for senior leaders who have outgrown their bands.',
        guard: 'Demonstrated ROI: saved 8 key technical contributors in Q2.',
        side: 'near',
        metric: '8 saved staff',
      },
    ],
    businessRequirements: 'Detect early organizational attrition warning signs before key talent departs, analyze cross-departmental promotion velocity, and optimize recruitment funnel performance.',
    coreDeliverables: [
      'Workforce health dashboard with attrition risk stratification by tenure',
      'Departmental headcount trajectory model and productivity benchmarking',
      'Recruitment pipeline conversion tracker measuring time-to-fill bottlenecks',
      'Compensation equity and performance appraisal correlation engine',
    ],
    techStack: ['Advanced Power BI', 'Python (Scikit-Learn)', 'SQL', 'Data Modeling'],
  },

  // 05: BEANPOINT DEMAND (Circular feedback loop)
  'beanpoint-demand': {
    id: 'beanpoint-demand',
    number: '05',
    label: 'BEANPOINT · RETAIL DEMAND & YIELD ENGINE',
    title: 'Ending morning rush inventory waste.',
    client: 'Specialty Retail & Multi-Unit F&B Chain',
    category: 'Demand Forecasting & Yield',
    lede: 'Perishable retail food loses margin every day to throwaways and afternoon stockouts. We engineered a machine learning demand engine forecasting footfall by the hour to optimize baking and staffing.',
    result: 'Perishable waste slashed to 1.8% and zero peak-hour stockouts across all retail stores.',
    layout: {
      viewBox: '10 40 640 460',
      width: 640,
      height: 460,
      originX: 10,
      originY: 40,
      accentColor: '#D97706', // Warm Amber / Terracotta
      nodes: [
        { x: 45, y: 90, w: 165, h: 68 },    // 01: Top Left
        { x: 240, y: 90, w: 165, h: 68 },   // 02: Top Mid
        { x: 435, y: 170, w: 165, h: 68 },  // 03: Mid Right
        { x: 240, y: 290, w: 165, h: 68 },  // 04: Bottom Mid
        { x: 45, y: 290, w: 165, h: 68 },   // 05: Bottom Left
      ],
      wires: [
        'M210 124 H240',
        'M405 124 H420 Q435 124 435 170',
        'M435 238 V250 Q435 290 405 290',
        'M240 324 H210',
      ],
      lane: {
        axis: 'y',
        at: 230,
        from: 25,
        to: 625,
        near: 'Kitchen Display & Counter Terminal',
        far: 'Demand Forecaster & Wholesaler EDI',
      },
      lock: [435, 230],
      centre: [320, 230],
      caption: 'Dynamic Perishable Inventory Pipeline',
      note: 'Real-time POS webhook streaming with automated reorder thresholds.',
    },
    stops: [
      {
        id: 'pos',
        stepNum: '01',
        node: 'POS Ingestion',
        detail: 'real-time receipt stream',
        title: 'Every register tap captured in milliseconds.',
        body: 'Every espresso ordered and pastry rung up streams through webhooks into the inventory ledger, tracking live ingredient depletion across milk, beans, and bakery items.',
        guard: 'Zero lag: stock levels update within 500ms of sale.',
        side: 'far',
        metric: '1,840 daily units',
      },
      {
        id: 'footfall',
        stepNum: '02',
        node: 'Footfall Predictor',
        detail: 'weather & calendar models',
        title: 'Morning rush predicted hour by hour.',
        body: 'By analyzing past sales patterns, localized weather, and calendar events, the engine tells store managers exactly how many orders will hit between 08:30 and 10:15 AM.',
        guard: 'Perfect staffing: no short-staffed morning queues.',
        side: 'far',
        metric: '±2.4% accuracy',
      },
      {
        id: 'combos',
        stepNum: '03',
        node: 'Basket Combos',
        detail: 'high-margin pairings',
        title: 'Promote items that customers buy together.',
        body: 'Basket mining reveals natural customer pairings—such as Flat Whites with Almond Croissants (+38% co-purchase rate)—giving baristas simple upsell ideas.',
        guard: 'Higher ticket value: expands average basket spend.',
        side: 'near',
        metric: '+38% combo lift',
      },
      {
        id: 'prep',
        stepNum: '04',
        node: 'Baking Schedule',
        detail: 'staggered batch prep',
        title: 'Bake in batches instead of all at once.',
        body: 'Rather than baking 50 pastries at opening and tossing leftovers at night, the kitchen display tells bakers to produce 25 at 07:00 and 15 at 11:30 based on live pace.',
        guard: 'Fresh food: perishable throwaways drop under 1.8%.',
        side: 'near',
        metric: '1.8% waste',
      },
      {
        id: 'edi',
        stepNum: '05',
        node: 'Auto Reorder',
        detail: 'automated wholesaler PO',
        title: 'Dairy and bean orders dispatched automatically.',
        body: 'When milk cartons or roasted beans dip below safety thresholds, the platform automatically fires off purchase orders to suppliers without manual calls.',
        guard: 'No mid-day stockouts: shelves always restocked in time.',
        side: 'near',
        metric: '14% savings',
      },
    ],
    businessRequirements: 'Prevent costly perishable inventory spoilage while avoiding mid-day stockouts by analyzing transaction-level POS receipts, basket affinity patterns, and peak footfall hours.',
    coreDeliverables: [
      'Hourly order volume prediction model forecasting peak staffing and inventory pull',
      'Basket affinity and item cross-sell analyzer identifying high-margin combos',
      'Waste reduction recommendation pipeline saving 14%+ on perishable orders',
      'Store manager daily action dashboard with demand volume predictions',
    ],
    techStack: ['Python', 'Pandas', 'Time-Series ML', 'Relational SQL'],
  },

  // 06: MEDIX PHARMACY (Dual verification sequential chain)
  'medix-pharmacy': {
    id: 'medix-pharmacy',
    number: '06',
    label: 'MEDIX · DISPENSARY MANAGEMENT & BATCH LEDGER',
    title: 'Zero expired medicine on dispensary shelves.',
    client: 'Clinical Dispensary & Pharmacy Group',
    category: 'Healthcare Operations OS',
    lede: 'Pharmacies lose inventory write-offs when newer medicine batches are sold ahead of older ones. We engineered a compliant dispensary management system enforcing strict FIFO queue expiration tracking.',
    result: 'Zero expired medicine waste and 100% statutory compliance during government health inspections.',
    layout: {
      viewBox: '10 40 640 460',
      width: 640,
      height: 460,
      originX: 10,
      originY: 40,
      accentColor: '#0D9488', // Teal
      nodes: [
        { x: 35, y: 80, w: 165, h: 68 },    // 01: Top Left
        { x: 235, y: 80, w: 170, h: 68 },   // 02: Top Mid
        { x: 440, y: 80, w: 165, h: 68 },   // 03: Top Right
        { x: 440, y: 280, w: 165, h: 68 },  // 04: Bottom Right
        { x: 235, y: 280, w: 170, h: 68 },  // 05: Bottom Mid
      ],
      wires: [
        'M200 114 H235',
        'M405 114 H440',
        'M522.5 148 V280',
        'M440 314 H405',
      ],
      lane: {
        axis: 'y',
        at: 210,
        from: 25,
        to: 625,
        near: 'Pharmacist Terminal & Barcode Scanner',
        far: 'FIFO Queue & Regulatory Audit Ledger',
      },
      lock: [522.5, 210],
      centre: [320, 210],
      caption: 'Clinical Dispensary & FIFO Workflow',
      note: 'Strict regulatory validation compliant with healthcare authorities.',
    },
    stops: [
      {
        id: 'rx',
        stepNum: '01',
        node: 'Prescription Scan',
        detail: 'laser barcode verification',
        title: 'Verify doctor and medicine in one scan.',
        body: 'Technicians scan the prescription barcode. The system verifies the physician’s active license and confirms patient dosage safety in seconds.',
        guard: 'Patient safety: blocks unverified or duplicate prescriptions.',
        side: 'near',
        metric: '148 dispenses',
      },
      {
        id: 'contra',
        stepNum: '02',
        node: 'Interaction Guard',
        detail: 'contraindication engine',
        title: 'Automatic warnings for dangerous drug mix-ups.',
        body: 'Cross-references clinical databases to warn pharmacists if the newly prescribed drug interferes with known patient allergies or active prescriptions.',
        guard: 'Clinical safety: prevents dangerous prescription conflicts.',
        side: 'far',
        metric: '100% safe',
      },
      {
        id: 'fifo',
        stepNum: '03',
        node: 'FIFO Priority',
        detail: 'oldest valid stock first',
        title: 'Oldest batch unlocked first by default.',
        body: 'When pulling antibiotics, the system requires the pharmacist to scan the batch expiring in 28 days before unlocking stock with longer shelf life.',
        guard: 'Zero expiration loss: older inventory always moves first.',
        side: 'far',
        metric: '0 write-offs',
      },
      {
        id: 'pos',
        stepNum: '04',
        node: 'Instant POS',
        detail: 'atomic stock ledger',
        title: 'Stock decreases and receipts print simultaneously.',
        body: 'Payment settles, inventory counts update atomically across the warehouse, and printed receipts include exact batch numbers and expiry dates.',
        guard: 'Clean bookkeeping: inventory and register stay in sync.',
        side: 'near',
        metric: '< 15s checkout',
      },
      {
        id: 'audit',
        stepNum: '05',
        node: 'Statutory Audit',
        detail: 'tamper-proof register',
        title: 'Inspection-ready records at all times.',
        body: 'Every single pill dispensed is entered into a permanent, encrypted audit log ready for formal government health authority inspection at any moment.',
        guard: 'Government compliance: certified against statutory standards.',
        side: 'far',
        metric: 'DRAP verified',
      },
    ],
    businessRequirements: 'Build a compliant pharmacy operations system that automates prescription fulfillment, tracks batch expiry dates via FIFO queues, and maintains regulatory audit compliance.',
    coreDeliverables: [
      'Point-of-sale checkout terminal with instant barcode search and customer ledger',
      'Dynamic FIFO batch expiration tracker with automated disposal warnings',
      'Automated supplier reorder generator triggered by minimum stock thresholds',
      'Daily regulated pharmaceutical dispensing audit trail',
    ],
    techStack: ['Java', 'JavaFX Modern UI', 'MySQL Relational Database', 'JasperReports'],
  },

  // 07: PROPVAL AVM (GIS radius & hedonic value pipeline)
  'propval-engine': {
    id: 'propval-engine',
    number: '07',
    label: 'PROPVAL · AUTOMATED VALUATION & REAL ESTATE AVM',
    title: 'Objective property valuations in seconds.',
    client: 'Real Estate Underwriting Fund',
    category: 'Algorithmic Valuation Model',
    lede: 'Manual property appraisals take weeks and are prone to human bias. We engineered an automated valuation model (AVM) evaluating square footage, neighborhood amenities, and sales comps for loan underwriting.',
    result: '<3.8% Mean Absolute Percentage Error (MAPE) across 5,000+ evaluated real estate assets.',
    layout: {
      viewBox: '10 40 640 460',
      width: 640,
      height: 460,
      originX: 10,
      originY: 40,
      accentColor: '#D97706', // Gold / Bronze
      nodes: [
        { x: 35, y: 120, w: 165, h: 68 },   // 01: Top Left
        { x: 235, y: 120, w: 170, h: 68 },  // 02: Top Mid
        { x: 440, y: 120, w: 165, h: 68 },  // 03: Top Right
        { x: 440, y: 300, w: 165, h: 68 },  // 04: Bottom Right
        { x: 235, y: 300, w: 170, h: 68 },  // 05: Bottom Mid
      ],
      wires: [
        'M200 154 H235',
        'M405 154 H440',
        'M522.5 188 V300',
        'M440 334 H405',
      ],
      lane: {
        axis: 'y',
        at: 240,
        from: 25,
        to: 625,
        near: 'Underwriter Committee Portal',
        far: 'Quantitative Machine Learning Core',
      },
      lock: [522.5, 240],
      centre: [320, 240],
      caption: 'Algorithmic Valuation Engine',
      note: 'Multi-algorithm ensemble valuation with SHAP feature explainability.',
    },
    stops: [
      {
        id: 'param',
        stepNum: '01',
        node: 'Asset Intake',
        detail: 'address, area & specs',
        title: 'Enter plot specifications once.',
        body: 'Underwriters enter the property address, gross square footage, architectural finish, and bedroom count into a clean intake interface.',
        guard: 'Clean data: validates municipal sector boundaries automatically.',
        side: 'near',
        metric: '4,200 sq.ft villa',
      },
      {
        id: 'gis',
        stepNum: '02',
        node: 'Spatial GIS',
        detail: 'amenity distance indexing',
        title: 'Location scored to 10-meter precision.',
        body: 'Spatial mapping algorithms calculate exact walking distances to prime schools, parks, and major business districts to determine the location premium.',
        guard: 'Objective location score: removes personal appraiser bias.',
        side: 'far',
        metric: '+20.7% lift',
      },
      {
        id: 'ml',
        stepNum: '03',
        node: 'Ensemble ML',
        detail: 'XGBoost + hedonic models',
        title: 'Point valuation with 90% confidence range.',
        body: 'Ensemble machine learning models cross-reference verified neighborhood comp sales to produce a confident market appraisal ($685,000) within a tight band.',
        guard: 'Underwriting safety: error rate stays under 3.8%.',
        side: 'far',
        metric: '< 3.8% error',
      },
      {
        id: 'shap',
        stepNum: '04',
        node: 'Value Drivers',
        detail: 'dollar-by-dollar breakdown',
        title: 'Explain every dollar to the loan committee.',
        body: 'SHAP explainability formulas show exactly what drove the valuation: location added +$142,000, square footage added +$118,000, and recent renovation added +$44,000.',
        guard: 'Transparent reasoning: no black-box mysteries.',
        side: 'near',
        metric: '96.2% confidence',
      },
      {
        id: 'tearsheet',
        stepNum: '05',
        node: 'Tear-Sheet PDF',
        detail: 'underwriting investment digest',
        title: 'Loan approval package in one click.',
        body: 'Generates an institutional PDF complete with expected rental yields (6.8% cap rate), debt coverage ratios, and local sales comp comparisons for credit committees.',
        guard: 'Bank ready: formatted directly for executive sign-off.',
        side: 'near',
        metric: '6.8% yield',
      },
    ],
    businessRequirements: 'Replace slow, subjective manual property appraisals with an automated machine learning valuation engine evaluating structural square footage, location amenities, and historical price comps.',
    coreDeliverables: [
      'Multi-algorithm valuation pipeline (Gradient Boosting, Random Forest, Hedonic Regression)',
      'Feature importance explainability breakdown explaining valuation premiums',
      'Interactive neighborhood comp analysis mapping appreciation rates and rental yields',
      'Automated investment summary PDF generator for loan underwriters',
    ],
    techStack: ['Python', 'XGBoost', 'Scikit-Learn', 'FastAPI', 'React'],
  },

  // 08: ENDOSCAN CLINICAL (High-precision clinical diagnostic triage)
  'endoscan-clinical': {
    id: 'endoscan-clinical',
    number: '08',
    label: 'ENDOSCAN · CLINICAL DIAGNOSTIC DECISION PLATFORM',
    title: 'Zero missed thyroid abnormalities in pathology.',
    client: 'Pathology Network & Diagnostic Labs',
    category: 'Diagnostic Decision Support',
    lede: 'Pathologists review hundreds of patient blood assays daily. We built an AI clinical decision support platform screening endocrine biomarkers to prioritize high-risk thyroid anomalies with zero false negatives.',
    result: '98.4% diagnostic sensitivity with zero missed critical anomalies across 4,200 clinical lab cases.',
    layout: {
      viewBox: '10 40 640 460',
      width: 640,
      height: 460,
      originX: 10,
      originY: 40,
      accentColor: '#0284C7', // Clinical Cobalt
      nodes: [
        { x: 35, y: 90, w: 165, h: 68 },    // 01: Top Left
        { x: 235, y: 90, w: 170, h: 68 },   // 02: Top Mid
        { x: 440, y: 150, w: 165, h: 68 },  // 03: Mid Right
        { x: 235, y: 280, w: 170, h: 68 },  // 04: Bottom Mid
        { x: 35, y: 280, w: 165, h: 68 },   // 05: Bottom Left
      ],
      wires: [
        'M200 124 H235',
        'M405 124 H420 Q440 124 440 150',
        'M440 218 V230 Q440 280 405 280',
        'M235 314 H200',
      ],
      lane: {
        axis: 'y',
        at: 220,
        from: 25,
        to: 625,
        near: 'Pathologist Workstation & LIMS',
        far: 'Diagnostic Inference Engine',
      },
      lock: [440, 220],
      centre: [320, 220],
      caption: 'Clinical Diagnostic Decision Flow',
      note: 'High-sensitivity classifier with certified electronic medical sign-off.',
    },
    stops: [
      {
        id: 'specimen',
        stepNum: '01',
        node: 'Specimen Intake',
        detail: 'barcode & patient token',
        title: 'Sample ingested with patient data anonymized.',
        body: 'Lab equipment scans specimen vials. Patient names are immediately tokenized into cryptographic IDs to ensure full healthcare privacy compliance.',
        guard: 'Medical confidentiality: zero health records exposed.',
        side: 'near',
        metric: 'HIPAA shield',
      },
      {
        id: 'assay',
        stepNum: '02',
        node: 'Assay Calibration',
        detail: 'TSH & FT4 unit normalization',
        title: 'Assay units calibrated against international standards.',
        body: 'Reagent measurements for TSH and Free T4 are automatically normalized to account for testing instrument temperatures and reagent variations.',
        guard: 'Scientific precision: eliminates reagent reading drift.',
        side: 'far',
        metric: '0.0% drift',
      },
      {
        id: 'classifier',
        stepNum: '03',
        node: 'Classifier AI',
        detail: 'high-sensitivity model',
        title: 'Tuned specifically to eliminate false negatives.',
        body: 'The inference core classifies samples into normal, subclinical, or high-risk autoimmune tiers, ensuring abnormal samples are immediately escalated to senior physicians.',
        guard: 'Critical sensitivity: 98.4% recall on abnormal specimens.',
        side: 'far',
        metric: '98.4% recall',
      },
      {
        id: 'radar',
        stepNum: '04',
        node: 'Biomarker Radar',
        detail: 'visual deviation mapping',
        title: 'Clear visual comparison against normal ranges.',
        body: 'Physicians see a clean visual radar showing exactly where the patient deviates from healthy reference populations without having to calculate ratios by hand.',
        guard: 'Doctor in control: AI assists but the physician decides.',
        side: 'near',
        metric: '96.8% confidence',
      },
      {
        id: 'signoff',
        stepNum: '05',
        node: 'Digital Sign-Off',
        detail: 'medical license signature',
        title: 'Reports certified and synced to hospital records.',
        body: 'The chief pathologist signs the digital lab report with their encrypted medical license key, transmitting the findings directly back to hospital records in under two seconds.',
        guard: 'Verifiable medicine: cryptographically sealed lab reports.',
        side: 'near',
        metric: '< 2s sync',
      },
    ],
    businessRequirements: 'Assist clinical pathologists in screening and prioritizing high-risk diagnostic blood assays and biomarker panels with high sensitivity and zero data loss.',
    coreDeliverables: [
      'High-sensitivity biomarker classification pipeline minimizing false negatives',
      'Clinical decision support interface displaying confidence scores and risk tiers',
      'Automated batch specimen intake parser for high-throughput lab instruments',
      'Patient record anonymization layer compliant with healthcare privacy regulations',
    ],
    techStack: ['Python', 'LightGBM', 'FastAPI Microservices', 'Docker'],
  },
};
