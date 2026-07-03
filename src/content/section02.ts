export const section02 = {
  chapterNum: '02',
  stage: 'standardize' as const,
  stageLabel: 'Standardized',
  title: 'Data Transformation & Standardization',
  promise: 'Watch chaos become order — one variable at a time.',
  handoff: 'Your SDTM captures what happened. Your ADaM makes it analyzable. Your TFLs present the evidence. But how do you write the code that produces these outputs reliably and reproducibly? That\'s where SAS programming, validation, and submission come in.',

  whyCDISC: {
    heading: 'Why CDISC Matters',
    intro: 'You\'ve received clean data from EDC. Now what? Before analysis or submission, you need to transform it into standardized formats. Enter CDISC — the universal language of clinical research data.',
    body: 'Clinical Data Interchange Standards Consortium (CDISC) is a global non-profit creating data standards for clinical trials. Before CDISC, every company organized data differently — one used "Male/Female," another "M/F," another "1/2" for sex. Multiply that across thousands of variables and hundreds of trials, and you get regulatory chaos.',
    benefits: [
      { label: 'Regulatory compliance', desc: 'FDA and EMA mandate CDISC for submissions' },
      { label: 'Efficient review', desc: 'Regulators know exactly what to expect and where to find it' },
      { label: 'Data sharing', desc: 'Studies can be compared across sponsors' },
      { label: 'Quality', desc: 'Standardized structure reduces errors' },
    ],
  },

  ecosystem: {
    heading: 'The CDISC Standards Ecosystem',
    intro: 'After CDASH standardizes collection at sites, data flows through a transformation pipeline:',
    standards: [
      { standard: 'CDASH', purpose: 'Harmonize data collection', yourRole: 'Understand CRF structure' },
      { standard: 'SDTM', purpose: 'Structure data for submission', yourRole: 'You create these datasets' },
      { standard: 'ADaM', purpose: 'Prepare analysis-ready datasets', yourRole: 'You create these datasets' },
      { standard: 'Define-XML', purpose: 'Document dataset metadata', yourRole: 'You generate this file' },
      { standard: 'SEND', purpose: 'Nonclinical (animal) data', yourRole: 'Awareness only' },
    ],
  },

  controlledTerminology: {
    heading: 'Controlled Terminology',
    intro: 'Standardized structures need standardized values. Controlled Terminology specifies how collected data should be represented — not what to collect, but how to express it.',
    table: [
      { terminology: 'CDISC CT', whatItCodes: 'CDISC-specific terms', whyYouCare: 'Ensures SEX = "M"/"F"/"U" everywhere, not "Male"/"1"/"Boy"' },
      { terminology: 'MedDRA', whatItCodes: 'Adverse events & conditions', whyYouCare: '"Headache" maps identically across all trials globally' },
      { terminology: 'WHODrug', whatItCodes: 'Medications', whyYouCare: '"ASPIRIN" coded the same whether prescribed in Tokyo or Toronto' },
    ],
    footer: 'You\'ll apply these while creating SDTM datasets — translating clinical observations into standardized coded values.',
  },

  sdtm: {
    heading: 'SDTM: Structuring Your Data for Submission',
    intro: 'Study Data Tabulation Model (SDTM) defines how to organize clinical trial data for regulatory submission. Think of it as sorting messy raw data into standardized, labelled boxes that regulators can easily review.',
    igNote: 'The SDTM Implementation Guide (IG) is your essential reference — familiarize yourself with it before attempting any mappings or conversions.',
    body: 'SDTM datasets are data tables submitted directly to regulatory authorities, containing details about participants — visits, treatments, and observations — organized by domain.',
    domains: {
      heading: 'Domains',
      intro: 'A domain is a group of observations sharing a common topic. Instead of one giant spreadsheet, SDTM separates data logically:',
      list: [
        { domain: 'DM', name: 'Demographics', description: 'One record per subject with demographic and baseline characteristics' },
        { domain: 'AE', name: 'Adverse Events', description: 'All adverse events encountered during the trial' },
        { domain: 'LB', name: 'Laboratory Tests', description: 'Lab results including chemistry, hematology, urinalysis' },
        { domain: 'VS', name: 'Vital Signs', description: 'Measurements like blood pressure, weight, temperature' },
        { domain: 'EX', name: 'Exposure', description: 'Drug administration: dose, route, start/end dates' },
        { domain: 'CM', name: 'Concomitant Medications', description: 'Prior and concomitant medication records' },
        { domain: 'MH', name: 'Medical History', description: 'Subject\'s pre-existing conditions' },
      ],
    },
    variableRoles: {
      heading: 'Variable Roles',
      intro: 'Every SDTM variable has a defined role — its function in the dataset:',
      roles: [
        { role: 'Identifier', description: 'Link records to subjects and studies', examples: ['STUDYID', 'USUBJID', 'DOMAIN'] },
        { role: 'Topic', description: 'The focus of the observation', examples: ['AETERM', 'LBTESTCD', 'VSTESTCD'] },
        { role: 'Timing', description: 'When the observation occurred', examples: ['AESTDTC', 'LBDTC', 'VISITNUM'] },
        { role: 'Qualifier', description: 'Additional characteristics of the observation', examples: ['AESEV', 'LBORRES', 'VSORRESU'] },
        { role: 'Rule', description: 'Algorithmic or decision rules', examples: ['DTYPE', 'EPOCH'] },
      ],
    },
  },

  adam: {
    heading: 'ADaM: Making Data Analysis-Ready',
    intro: 'SDTM is designed for submission and review, not for running statistical tests. You can\'t easily run a "change from baseline" analysis directly on SDTM.',
    body: 'The Analysis Data Model (ADaM) bridges this gap — standardized analysis-ready datasets created from SDTM, with derived variables, baseline calculations, and analysis flags built in.',
    igNote: 'The ADaM IG is your guide here, just as SDTM IG was for SDTM.',
    datasets: [
      {
        name: 'ADSL',
        fullName: 'Subject-Level Analysis Dataset',
        description: 'One row per patient. Baseline characteristics, treatment details, population flags. Every other ADaM dataset links back to ADSL — your master patient list.',
        keyVars: ['STUDYID', 'USUBJID', 'SAFFL', 'ITTFL', 'PPROTFL', 'TRTPN', 'AGE', 'SEX'],
      },
      {
        name: 'BDS',
        fullName: 'Basic Data Structure',
        description: 'Repeated measurements: vital signs, labs. Power comes from derived variables: BASE (baseline), AVAL (current value), CHG (change from baseline), PCHG (percent change).',
        keyVars: ['USUBJID', 'PARAM', 'PARAMCD', 'AVAL', 'BASE', 'CHG', 'PCHG', 'AVISITN'],
      },
      {
        name: 'OCCDS',
        fullName: 'Occurrence Data Structure',
        description: 'Events occurring zero or multiple times: adverse events, medications. Key concept: treatment-emergent flags showing what started after treatment.',
        keyVars: ['USUBJID', 'AETERM', 'AEDECOD', 'TRTEMFL', 'AESEV', 'AEREL'],
      },
      {
        name: 'ADTTE',
        fullName: 'Time-to-Event',
        description: 'Survival endpoints: time from treatment start to event. Contains start dates, event dates, censoring flags. More relevant for oncology/cardiovascular trials.',
        keyVars: ['USUBJID', 'PARAM', 'AVAL', 'CNSR', 'STARTDT', 'ADT'],
      },
    ],
    variables: {
      heading: 'Key ADaM Variables',
      groups: [
        { group: 'Identifiers', vars: ['STUDYID', 'USUBJID'], note: 'Link everything together' },
        { group: 'Analysis Values', vars: ['PARAM/PARAMCD', 'AVAL', 'AVALC'], note: 'What you\'re measuring and its value' },
        { group: 'Baseline & Change', vars: ['BASE', 'CHG', 'PCHG'], note: 'Derived change from baseline' },
        { group: 'Timing', vars: ['AVISIT/AVISITN', 'ADT/ADY'], note: 'Analysis visit and study day' },
        { group: 'Flags', vars: ['ANL01FL', 'SAFFL', 'ITTFL', 'PPROTFL'], note: 'Population and analysis flags' },
        { group: 'Treatment', vars: ['TRTA/TRTP', 'TRTSDT/TRTEDT'], note: 'Actual vs. planned treatment' },
      ],
    },
  },

  tfls: {
    heading: 'TFLs: The Evidence Package',
    intro: 'You\'ve built SDTM and ADaM. But regulators don\'t read your datasets — they read outputs. Tables, Figures, and Listings (TFLs) are the final deliverables presenting clinical evidence in a format humans can evaluate and make approval decisions from.',
    types: [
      { type: 'Tables', description: 'Summarized results: counts, percentages, means, p-values. "How many patients had adverse events by treatment group?"', icon: '⊞' },
      { type: 'Figures', description: 'Visual representations: Kaplan-Meier curves, forest plots, bar charts. Communicate patterns at a glance.', icon: '◈' },
      { type: 'Listings', description: 'Patient-level detail: every individual data point laid out row by row. Lets reviewers drill into specific patients.', icon: '≡' },
    ],
    mockShells: {
      heading: 'Mock Shells and Specifications',
      body: 'You don\'t design TFLs from scratch. Before programming starts, biostatisticians create mock shells — templates showing exactly what the final output should look like, filled with placeholder data ("xx.x" or "nn (xx.x%)"). Mock shells define which variables appear, how data is grouped, what statistics to display, headers, footnotes, and formatting.',
      yourJob: 'Your job: program code that produces output matching the shell exactly — same structure, same labels, same decimal places, real data.',
    },
    workflow: ['Receive mock shell and SAP specifications', 'Identify which ADaM dataset(s) and variables feed the output', 'Write the SAS program to produce the output', 'Validate against the shell and an independently programmed version', 'Deliver final outputs for CSR inclusion'],
  },
}
