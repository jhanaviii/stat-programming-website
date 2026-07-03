export const section01 = {
  chapterNum: '01',
  stage: 'capture' as const,
  stageLabel: 'Captured',
  title: 'The Clinical Trial World & Your Data\'s Journey',
  promise: 'Follow the molecule from discovery to your desk.',
  handoff: 'This is where your work begins: transforming that raw data into SDTM datasets, then ADaM, then TFLs.',

  opening: {
    para1: 'A researcher discovers a molecule that could treat Alzheimer\'s disease. Ten years later, it becomes a life-saving medication. Between these moments lies a clinical trial, and at its heart sits the statistical programmer, ensuring every data point is accurate and submission-ready.',
  },

  whatIsATrial: {
    heading: 'What is a Clinical Trial?',
    body: 'The goal of clinical trials is to determine if a new test or treatment works and is safe. After researchers test new therapies or procedures in the laboratory and in animal studies, the most promising experimental treatments are moved into clinical trials, which are conducted in phases. During a trial, more information is gained about an experimental treatment, its risks, and its effectiveness. Before a drug reaches your pharmacy shelf, it passes through a carefully staged pipeline.',
  },

  whereStatProgFits: {
    heading: 'Where Statistical Programming Fits',
    body: 'Statistical programmers typically work in the statistics or biostatistics department of pharmaceutical companies, biotech R&D groups, or CROs. You\'ll be using your technical and programming skills to help clinical trial statisticians perform their analyses more efficiently. And while this guide focuses on the typical statistical programmer role, your scope can expand — sometimes you\'ll find yourself assisting with clinical data management operations or other areas where your technical skills add value.',
    dailyWork: [
      'Transforming raw clinical data into standardized SDTM datasets',
      'Building analysis-ready ADaM datasets from SDTM',
      'Programming Tables, Figures, and Listings (TFLs) for regulatory submission',
      'Validating datasets to ensure accuracy and regulatory compliance',
      'Supporting the clinical study report with clean, traceable outputs',
    ],
  },

  stakeholders: {
    heading: 'Key Stakeholders and the Regulatory Landscape',
    body: 'Sponsors (pharmaceutical companies) initiate, fund, and take responsibility for trials, setting the programming standards you\'ll follow. Contract Research Organizations (CROs) are specialized companies conducting trial operations, data collection, statistical programming, and regulatory submissions on behalf of sponsors. Regulatory Agencies govern drug approval: the FDA (United States), EMA (European Union), PMDA (Japan), and MHRA (UK) review and approve new treatments.',
    team: 'Your immediate team includes biostatisticians who design the analyses, data managers who clean the data, clinical operations who run the trial sites, and medical writers who compile reports using your outputs.',
    standards: 'Your work is governed by a stack of regulatory standards — from Good Clinical Practice (GCP) at the foundation, to ICH guidelines defining how trials and reports should be structured, to CDISC standards for data formatting, all submitted via eCTD and compliant with 21 CFR Part 11 (electronic records and signatures). These ensure data integrity and patient safety.',
    stakeholderList: [
      { role: 'Sponsor', description: 'Pharmaceutical company funding and owning the trial; sets programming standards', examples: ['AstraZeneca', 'Pfizer', 'Roche'] },
      { role: 'CRO', description: 'Contract Research Organization handling trial operations and submissions', examples: ['IQVIA', 'PPD', 'Covance'] },
      { role: 'FDA', description: 'US Food & Drug Administration — reviews and approves new treatments', examples: ['CDER', 'CBER'] },
      { role: 'EMA', description: 'European Medicines Agency — EU regulatory authority', examples: ['CHMP', 'EMA/EMEA'] },
      { role: 'PMDA', description: 'Pharmaceuticals and Medical Devices Agency — Japan', examples: ['Ministry of Health'] },
      { role: 'MHRA', description: 'Medicines and Healthcare products Regulatory Agency — UK', examples: ['Post-Brexit UK approval'] },
    ],
  },

  protocol: {
    heading: 'The Protocol',
    intro: 'Before the first patient enrols, clinical trials require careful planning. Think of it like building a house — you need blueprints before pouring concrete. In clinical trials, these "blueprints" are the protocol, CRFs, and data capture systems that define what data you\'ll collect and how.',
    body: 'The protocol is the comprehensive document defining every aspect of the study. Everything you program traces back to this document.',
    table: [
      { component: 'Study Objectives', defines: 'What questions the trial answers', whyYouCare: 'Tells you what endpoints to analyze' },
      { component: 'Study Design', defines: 'Randomized? Blinded? Crossover?', whyYouCare: 'Determines how you structure data' },
      { component: 'Patient Population', defines: 'Who can participate (inclusion/exclusion)', whyYouCare: 'Defines analysis populations' },
      { component: 'Treatment Arms', defines: 'What drugs/doses patients receive', whyYouCare: 'Determines treatment variables' },
      { component: 'Visit Schedule', defines: 'When patients come to clinic', whyYouCare: 'Defines timepoint variables' },
      { component: 'Endpoints', defines: 'Primary and secondary outcomes', whyYouCare: 'What you\'re measuring and analyzing' },
      { component: 'Statistical Analysis Plan (SAP)', defines: 'How data will be analyzed', whyYouCare: 'Your programming roadmap' },
    ],
    footer: 'Every dataset you create, every variable you derive, every analysis you program must align with the protocol. You\'ll reference it constantly.',
  },

  crf: {
    heading: 'CRF: Capturing Patient Data',
    body: 'The Case Report Form (CRF) is the structured document collecting data from each patient. Every measurement, symptom, and lab result flows through the CRF. A typical CRF captures demographics, medical history, vital signs, lab results, adverse events, concomitant medications, and efficacy assessments — essentially a structured interview form ensuring every site worldwide asks the same questions the same way.',
  },

  cdash: {
    heading: 'CDASH: Standardizing Data Collection',
    problem: 'Without standardization — Site A asks: "What is patient\'s date of birth?" Site B asks: "How old is the patient in years?" Site C asks: "Select age range: 18–30, 31–45, 46–60, 60+." Three sites, three completely different data points. Multiply that across 200 sites in 30 countries.',
    solution: 'Clinical Data Acquisition Standards Harmonization (CDASH) fixes this by establishing consistent collection across all trials.',
    table: [
      { element: 'Field Names', standardizes: 'Variable names', example: 'USUBJID, SEX, RACE, BRTHDAT' },
      { element: 'Formats', standardizes: 'Data formats', example: 'Dates: YYYY-MM-DD, Times: HH:MM' },
      { element: 'Terminology', standardizes: 'Controlled vocabularies', example: 'SEX: "M", "F", "U"' },
    ],
    footer: 'With CDASH, all sites use the same field name (BRTHDAT) in the same format (YYYY-MM-DD). One language, globally.',
  },

  edc: {
    heading: 'EDC Systems: Where Data Lives',
    body: 'Electronic Data Capture (EDC) is the digital platform where eCRFs live — the system where clinical sites enter patient data in real-time. The shift to EDC transformed everything: data goes straight into the system with real-time validation catching errors immediately. Blood pressure can\'t be negative? The system won\'t let you save it. Visit date before consent? Instant alert.',
  },

  cdms: {
    heading: 'Clinical Data Management Systems (CDMS)',
    body: 'The CDMS is the central hub integrating all trial data from multiple sources (EDC, labs, ePRO, wearables). It runs validation checks beyond what EDC catches, manages queries, maintains audit trails, and exports clean datasets. After database lock, you receive data specifications, annotated CRFs, edit check specs, and query logs. Your job starts here: verify data receipt and begin SDTM mapping.',
  },

  mrsJohnson: {
    heading: 'From Patient to Your Desk: Following a Single Data Point',
    intro: 'Let\'s make this concrete.',
    story: 'Mrs. Johnson comes in for her Week 4 visit in a hypertension trial. The study coordinator measures her blood pressure — 128/82 mmHg — and immediately enters it into the EDC system. The system validates instantly: value is numeric, within expected range, units match.',
    query: 'Say the coordinator accidentally typed "1280." The system flags it and generates an automatic query: "Please verify systolic blood pressure value of 1280 mmHg — appears to be data entry error." The site confirms it should be 128, corrects it, and closes the query. Every change is logged in the audit trail.',
    lock: 'After all patients complete the trial and all queries are resolved, the database is locked — no more changes allowed. The clean dataset is exported and delivered to you.',
  },
}
