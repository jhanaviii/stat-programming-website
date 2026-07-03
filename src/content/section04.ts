export const section04 = {
  chapterNum: '04',
  stage: 'validate' as const,
  stageLabel: 'Validated',
  title: 'Validation & Quality Control',
  promise: 'Patient safety depends on this chapter.',
  handoff: 'With every number traced, every log clean, and every standard met — your data is ready for the most important journey of all.',

  hook: {
    heading: 'The Second Pilot',
    body: 'Validation can be considered as having a second pilot check the flight plan before taking off to ensure passenger safety. Following the same analogy, the patient safety depends on the accuracy, thus, one person\'s job is not enough.',
  },

  whyCritical: {
    heading: 'Why Validation is Critical',
    points: [
      'Patient safety comes first — dose and vital sign errors cannot slip through.',
      'Even small mistakes have real consequences.',
      'Validation is the safeguard that checks data against the source and keeps results submission-ready.',
      'Regulators — the FDA and EMA — require an independent check.',
      'In the end, validation links every outcome to its origin and supports confident decisions.',
    ],
  },

  fiveSteps: {
    heading: 'The Five Most Important Validation Steps',
    steps: [
      {
        num: 1,
        title: 'Know the Regulations',
        description: 'Understanding HIPAA (patient data protection), CFR Title 21 Part 11 (electronic records), and ICH guidelines provides the regulatory framework that governs validation requirements.',
        tag: 'Foundation',
      },
      {
        num: 2,
        title: 'Clean Logs First',
        description: 'Start with error-free, warning-free logs. Review logs systematically for ERROR, WARNING, INFO messages, and suspicious NOTEs like "Character values converted to numeric" or "Missing values generated."',
        tag: 'Log Review',
      },
      {
        num: 3,
        title: 'Code Review Before Validation',
        description: 'Ensure code is readable, well-commented, follows logical flow, and adheres to company standards. Poor code structure makes validation ineffective.',
        tag: 'Code Quality',
      },
      {
        num: 4,
        title: 'Make the Code Do the Work',
        description: 'Build automated safeguards using "data traps" — defensive programming blocks that flag data violating logical assumptions.',
        tag: 'Data Traps',
        code: `/* Data trap: Check for impossible values */\nif age < 0 or age > 120 then do;\n    put "ERROR: Invalid age detected - " usubjid= age=;\n    age_flag = 'INVALID';\nend;`,
      },
      {
        num: 5,
        title: 'Systematic Comparison Process',
        description: 'Use PROC COMPARE systematically to identify discrepancies.',
        tag: 'PROC COMPARE',
        code: `proc compare base=original_results compare=validation_results;\n    var efficacy_endpoint safety_count;\nrun;`,
      },
    ],
  },

  methods: {
    heading: 'Validation Methods',
    list: [
      {
        id: 'independent',
        name: 'Independent Programming',
        description: 'The gold standard where two programmers independently create the same analysis using different approaches. It\'s more like having two accountants prepare the tax return — if they match, then confidence is high.',
        tier: 'Gold Standard',
      },
      {
        id: 'peer',
        name: 'Peer Review',
        description: 'One programmer creates the analysis and another reviews the code and logic.',
        tier: 'Standard',
      },
    ],
  },

  tools: {
    heading: 'Validation Tools and Techniques',
    list: [
      {
        name: 'PROC COMPARE',
        description: 'A rigorous cross-check between Production and Validation datasets, systematically scanning for differences in values or structure. "Datasets are identical" is the gold standard, while messages like "Values differ" or "Variable missing" are red flags that prompt a deeper look into the code and data logic.',
        icon: '⊜',
      },
      {
        name: 'SAS Debugging Tools',
        description: 'When not doing full double programming, trace what your code is doing with MPRINT, MLOGIC, and SYMBOLGEN to see macro execution and variable resolution.',
        icon: '⊙',
      },
      {
        name: 'Systematic Log Analysis',
        description: 'The final safety net — read the log end to end and scan for warnings, missing value notes, and errors to confirm that data were processed correctly and with integrity from start to finish.',
        icon: '⊗',
      },
    ],
  },

  riskMatrix: {
    heading: 'Risk-Based Validation',
    intro: 'Not every program needs double programming. Think of airport security where high-risk items get extra screening and low-risk items move faster. We use the same risk-based approach to focus time on the most critical code.',
    body: 'Risk blends likelihood of harm with impact, and we also weigh complexity, programmer experience, and reusability (one-off vs cross-study). It is better to use a risk assessment matrix (per Jane Marrer et al.) to pick the right validation depth and allocate resources wisely.',
    matrix: [
      { likelihood: 'High',   impact: 'High',   level: 'High'   },
      { likelihood: 'High',   impact: 'Medium', level: 'High'   },
      { likelihood: 'High',   impact: 'Low',    level: 'Medium' },
      { likelihood: 'Medium', impact: 'High',   level: 'High'   },
      { likelihood: 'Medium', impact: 'Medium', level: 'Medium' },
      { likelihood: 'Medium', impact: 'Low',    level: 'Medium' },
      { likelihood: 'Low',    impact: 'High',   level: 'Medium' },
      { likelihood: 'Low',    impact: 'Medium', level: 'Low'    },
      { likelihood: 'Low',    impact: 'Low',    level: 'Low'    },
    ],
    methodsByLevel: {
      high: ['Double Independent coding with PROC COMPARE', 'Statistical review of complex derivations', 'Clinical review of outputs', 'Comprehensive documentation'],
      medium: ['Independent code review', 'Output spot-checking', 'Cross-table count verification', 'Standard documentation'],
      low: ['Automated log checking', 'Peer review of changes', 'Comparison to previous versions', 'Minimal documentation'],
    },
  },

  automatedTools: {
    heading: 'Use of Automated Validation Tools',
    body: 'Think of clinical programming like building a huge Lego castle, where every brick must fit exactly right. To keep everything in order, we use tools like Pinnacle 21, which works like a super scanner to check that all the blocks follow the official rules. We also set up our own robot helpers in the form of custom macros that handle the repetitive checks repeatedly.',
  },

  qaStandards: {
    heading: 'Quality Assurance Standards',
    intro: 'Think of quality assurance standards like building codes for skyscrapers. They provide the essential framework that ensures safety, reliability, and regulatory acceptance across the pharmaceutical industry.',
    pillars: [
      {
        id: 'gcp',
        name: 'Good Clinical Practice (GCP)',
        analogy: 'Like the fundamental rules of fair play in sports — ensures all researchers follow the same ethical guidelines and data integrity standards.',
        description: 'GCP ensures clinical trials are conducted ethically through the ALCOA principle.',
        alcoa: [
          { letter: 'A', word: 'Attributable', meaning: 'Who created it' },
          { letter: 'L', word: 'Legible', meaning: 'Readable' },
          { letter: 'C', word: 'Contemporaneous', meaning: 'Recorded when it happened' },
          { letter: 'O', word: 'Original', meaning: 'First recording' },
          { letter: 'A', word: 'Accurate', meaning: 'Correct and complete' },
        ],
        footer: 'Like having referees in a game, GCP provides oversight to ensure patient safety and data reliability.',
      },
      {
        id: 'ich',
        name: 'ICH Guidelines',
        analogy: 'Like having universal electrical outlet standards — ensures clinical data "plugs in" seamlessly across different countries and regulatory agencies.',
        description: 'International harmonization standards provide common definitions and quality requirements, enabling consistent data collection across global submissions.',
        footer: 'Like using the same measurement system worldwide, ICH prevents confusion and ensures regulatory reviewers understand your data regardless of origin.',
        alcoa: null,
      },
      {
        id: 'cfr11',
        name: '21 CFR Part 11',
        analogy: 'Like a high-security bank vault system — protects electronic data integrity with the same legal standing as paper documents.',
        description: 'Electronic Records and Signatures requirements.',
        requirements: [
          { item: 'Audit trails', desc: 'Like security cameras recording every person who enters, what they did, and when' },
          { item: 'Data security', desc: 'Like multiple locks preventing unauthorized changes to critical information' },
          { item: 'Electronic signatures', desc: 'Like digital notary seals that legally validate approvals' },
        ],
        footer: '',
        alcoa: null,
      },
    ],
  },

  documentation: {
    heading: 'Documentation Requirements',
    items: [
      {
        name: 'Audit Trails',
        analogy: 'Like a flight recorder (black box)',
        description: 'Captures every data action — who made changes, what was changed, when, and why.',
      },
      {
        name: 'Standard Operating Procedures (SOPs)',
        analogy: 'Like detailed assembly instructions',
        description: 'Ensures any qualified person can achieve consistent validation results.',
      },
      {
        name: 'Traceability',
        analogy: 'Like GPS tracking',
        description: 'Shows the complete journey from raw patient data → SDTM → ADaM → final tables, enabling regulators to follow every transformation step.',
      },
    ],
  },
}
