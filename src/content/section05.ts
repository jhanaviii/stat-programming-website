export const section05 = {
  chapterNum: '05',
  stage: 'submit' as const,
  stageLabel: 'Submitted',
  title: 'Regulatory Submission & Approval',
  promise: 'The data point reaches the judges. The molecule becomes a medicine.',
  handoff: 'A researcher discovers a molecule that could treat Alzheimer\'s disease. Ten years later — with your work — it becomes a life-saving medication.',

  intro: 'This section shows how to hand your study to regulators in a clear, standard way. You will see what to include, how to organize it, and how reviewers check it. We cover the key pieces — SDTM, ADaM, TLFs, Define-XML, and XPT — and how they work together so reviews are smooth and fast.',

  ectd: {
    heading: 'The Submission Package (eCTD)',
    analogy: 'Think of a regulatory submission like sending your high school science fair project to a panel of expert judges. To ensure they can judge thousands of projects fairly and quickly, every student must use the exact same standard briefcase (the eCTD).',
    body: 'An eCTD (Electronic Common Technical Document) is the mandatory global standard for organizing and submitting regulatory documents and data to health authorities. The briefcase has fixed folders and tabs. Each module has its own spot, so reviewers open the right tab and find exactly what they need without hunting.',
    contents: [
      {
        id: 'csr',
        label: 'CSR',
        name: 'Clinical Study Report',
        description: 'The story of the study — plan, what happened, and what the results mean.',
        icon: '📋',
      },
      {
        id: 'datasets',
        label: 'Datasets',
        name: 'The Proof',
        description: 'The raw evidence beside the story — sealed lab readouts. If something is questioned, the data backs it up.',
        icon: '🗄️',
      },
      {
        id: 'standards',
        label: 'SDTM/ADaM/TFLs',
        name: 'The Ingredients',
        description: 'The standards that organize data, prepare analysis, show results, and explain variables and derivations.',
        icon: '⚗️',
      },
      {
        id: 'xpt',
        label: 'XPT',
        name: 'Dataset Format',
        description: 'The universal charger for data — transport files open the same way on any reviewer\'s system.',
        icon: '🔌',
      },
      {
        id: 'guide',
        label: 'cSDRG/ADRG',
        name: 'Reviewer\'s Guide',
        description: 'A quick tour and roadmap that highlights key sections, explains quirks, and helps reviewers navigate smoothly.',
        icon: '🗺️',
      },
    ],
  },

  defineXML: {
    heading: 'Define-XML',
    subtitle: 'The Ingredient List and Map',
    intro: 'Think of Define-XML like the master ingredient list and the map of how the dish reached the table. You serve the dataset to the judges and Define-XML tells them what each piece is, how it was made, and where it came from. It removes guesswork so reviewers read your data the way you intended.',
    components: [
      {
        name: 'Variables',
        subtitle: 'The Nutrition Labels',
        description: 'They spell out names, types, lengths, formats, and meanings so no one confuses text with numbers or mixes up units.',
      },
      {
        name: 'Derivations',
        subtitle: 'Step-By-Step Recipe',
        description: 'Explain exactly how a value was calculated or transformed, so a reviewer can follow the method and get the same result.',
      },
      {
        name: 'Origins',
        subtitle: 'The Supply Chain',
        description: 'Show whether a value was entered directly by a nurse, calculated by code, or imported from a central lab — making the data fully traceable.',
      },
    ],
    controlledTerminology: {
      heading: 'Linking to Controlled Terminologies',
      body: 'Imagine trying to buy a medium shirt but every store uses a different size chart. Controlled terminology is like ISO standard sizing: everyone agrees what "medium" means. Define-XML applies that same idea to your data, so "normal" in your study matches "normal" from a study five years ago. It lines everything up to the industry\'s universal ruler, which lets reviewers compare results fairly across studies.',
    },
    tools: {
      heading: 'Tools for Generating Define-XML',
      subtitle: 'The TurboTax Approach',
      body: 'Writing raw Define-XML by hand is like trying to file your taxes by rewriting the entire tax code. Instead, you use tools such as Pinnacle 21 or SAS toolkits — which work like tax software: you answer structured questions or complete a spreadsheet, and the tool compiles everything into the official format the FDA requires.',
    },
  },

  validation: {
    heading: 'Validation of Metadata',
    subtitle: 'The Airport Security Scanner',
    body: 'Before your data can enter the regulatory terminal, it must pass through a scanner. Think of validation as the security X-ray: if your paperwork in the Define-XML says you are carrying water, but the scanner sees oil in the dataset, the alarm goes off. This check ensures the documentation and the data are true twins; if they do not match, reviewers cannot trust either.',
  },

  submissions: {
    heading: 'Submissions',
    phases: [
      {
        name: 'Pre-submission preparation',
        subtitle: 'The Pre-flight Check',
        description: 'Confirm file paths, make sure Define-XML links open, run Pinnacle 21, and resolve errors and key warnings. The goal is a clean log and a complete, readable eCTD package before "wheels up."',
      },
      {
        name: 'Database lock',
        subtitle: 'Pouring Concrete',
        description: 'After data cleaning and sign-off, lock the database so numbers stop changing. Run final, version-controlled programs and freeze outputs — these are the results reviewers will see.',
      },
      {
        name: 'Submission process',
        subtitle: 'FDA, EMA, Other Agencies',
        description: 'Package modules in eCTD format and transmit via the Electronic Submissions Gateway. Agencies may emphasize different views: FDA digs into SDTM and traceability; EMA leans on summaries and narratives. The core structure stays standard.',
      },
      {
        name: 'Post-submission',
        subtitle: 'Help-Desk Mode',
        description: 'Reviewers ask about methods, derivations, or odd data. Explain clearly, supply focused ad hoc tables or figures if needed, and keep responses traceable back to source and code.',
      },
    ],
  },

  timeline: {
    heading: 'Timeline: From Submission to Approval',
    intro: 'Expect months, not days.',
    milestones: [
      { phase: 'Technical Check', duration: 'Days 1–60', description: 'Technical check of organization and completeness', agency: 'both' },
      { phase: 'Detailed Review', duration: 'Months 2–6', description: 'Detailed review of clinical data and statistical analyses', agency: 'both' },
      { phase: 'Q&A Period', duration: 'Months 3–10', description: 'Regulatory queries and sponsor responses; your help-desk role', agency: 'both' },
      { phase: 'Decision', duration: 'Months 6–12+', description: 'Approval, approvable letter, or complete response letter', agency: 'both' },
    ],
    yourRole: 'Be the data detective. When asked "Where did this number come from?", you trace it to dataset and code, re-run if needed, and provide tight, audit-ready evidence that matches the submission.',
  },
}
