export const section03 = {
  chapterNum: '03',
  stage: 'program' as const,
  stageLabel: 'Programmed',
  title: 'SAS Programming',
  promise: 'Pick up the tools. Learn the craft.',
  handoff: 'With GPP, validation becomes straightforward — and your code becomes the foundation regulators trust.',

  whySAS: {
    heading: 'Why is SAS Used Across Majority of Pharma Companies?',
    intro: 'SAS is the specialized language that turns raw clinical data into precise, regulator-ready reports for new medicine approvals. It excels in high-stakes settings where precision outweighs speed, providing a tightly controlled framework that ensures consistent calculations from vitals to efficacy across the industry.',
    reasons: [
      {
        id: 'lego',
        label: 'The "Pre-built LEGO Factory"',
        description: 'Validated PROCs are snap-fit building blocks for analyses. Teams assemble complex outputs quickly and reliably, unlike custom builds in R/Python that can fail if bespoke components break.',
        icon: '⬡',
      },
      {
        id: 'consistency',
        label: 'Consistency',
        description: 'Centrally validated algorithms deliver the same results across time, place, and machines. Regulators using the same software get identical answers — like a class using the same calculator to avoid rounding or version drift.',
        icon: '⟳',
      },
      {
        id: 'safety',
        label: 'Safety and Security',
        description: 'Changes are versioned and tracked. SAS maintains audit trails that record who changed what and when, supporting FDA review and reducing supply-chain risks seen with open-source libraries.',
        icon: '⊕',
      },
      {
        id: 'shipping',
        label: 'The "Standard Shipping Container"',
        description: 'Native CDISC alignment and .xpt files send data in the exact format FDA expects, making review faster by using identical "boxes" across submissions.',
        icon: '▣',
      },
    ],
  },

  procs: {
    heading: 'The Four Core PROCs',
    intro: 'While SAS contains thousands of specialized commands, most clinical programming tasks are handled by a small, elite group of powerful tools known as "Procedures." In practice, PROC FREQ, PROC MEANS, PROC SQL, and PROC REPORT cover about 80–90% of daily tasks.',
    list: [
      {
        name: 'PROC FREQ',
        analogy: 'Your quick counter for categories — like a voting machine that tallies choices.',
        description: 'Get one-way counts, cross tabs, and multiway breakdowns. Used for safety and demographics.',
        example: 'In 500 patients: headaches 45 (9%) on treatment vs 12 (4.8%) on placebo.',
        usedFor: 'Safety tables, adverse event summaries, demographics counts',
        code: `PROC FREQ DATA=ADVERSE_EVENTS;\n    TABLES TREATMENT*ADVERSE_EVENT / NOCOL NOPERCENT MISSING;\n    /* CREATES CROSS-TABULATION SHOWING AE COUNTS BY TREATMENT */\n    /* OUTPUT SHOWS: TREATMENT A: HEADACHE=45, NAUSEA=23 */\n    /*              TREATMENT B: HEADACHE=12, NAUSEA=8  */\nRUN;`,
      },
      {
        name: 'PROC MEANS',
        analogy: 'Your go-to for continuous data — like a sports statistician calculating averages.',
        description: 'Reports N, mean, SD, min, max, median, quartiles, confidence intervals and percentiles.',
        example: 'Cholesterol change: Drug -45.2 mg/dL (SD 12.3) vs Placebo -2.1 (SD 8.7).',
        usedFor: 'Labs, efficacy summaries, baseline characteristics',
        code: `PROC MEANS DATA=LAB_DATA N MEAN STD MEDIAN MAXDEC=1;\n    VAR CHOLESTEROL_CHANGE SYSTOLIC_BP_CHANGE;\n    CLASS TREATMENT_GROUP VISIT;\n    /* CREATES SUMMARY STATISTICS BY TREATMENT AND VISIT */\n    /* OUTPUT: WEEK 12 - DRUG: MEAN=-45.2, PLACEBO: MEAN=-2.1 */\nRUN;`,
      },
      {
        name: 'PROC SQL',
        analogy: 'Queries and combines data from multiple sources to build analysis datasets.',
        description: 'Performs inner, left/right, and full joins. Merges SDTM domains, creates analysis populations.',
        example: 'Combining baseline characteristics with Week 12 efficacy to form the analysis dataset.',
        usedFor: 'Merging SDTM domains, building analysis populations, linking demographics with outcomes',
        code: `PROC SQL;\n    CREATE TABLE ANALYSIS_DATA AS\n    SELECT A.USUBJID, A.AGE, A.TREATMENT, B.LAB_VALUE, B.VISIT\n    FROM DEMOGRAPHICS A\n    INNER JOIN LAB_DATA B\n    ON A.USUBJID = B.USUBJID\n    WHERE B.VISIT = 'WEEK 12';\nQUIT;`,
      },
      {
        name: 'PROC REPORT',
        analogy: 'The publisher that polishes raw data into regulator-ready outputs — like a layout editor meeting FDA standards.',
        description: 'Produces summary tables, patient-level listings, and crosstab reports for submissions.',
        example: 'Table 14.2.1 — Demographics and Baseline Characteristics.',
        usedFor: 'TFLs, demographics tables, adverse event summaries',
        code: `PROC REPORT DATA=DEMOGRAPHICS NOWD;\n    COLUMN TREATMENT AGE_MEAN WEIGHT_MEAN HEIGHT_MEAN;\n    DEFINE TREATMENT / GROUP "TREATMENT GROUP" WIDTH=15;\n    DEFINE AGE_MEAN / ANALYSIS "MEAN AGE (YEARS)" FORMAT=5.1;\n    DEFINE WEIGHT_MEAN / ANALYSIS "MEAN WEIGHT (KG)" FORMAT=6.1;\n    /* CREATES FORMATTED TABLE: TREATMENT A: AGE=45.2, WEIGHT=72.3 */\nRUN;`,
      },
    ],
  },

  codeStructure: {
    heading: 'Code Structure and Documentation Requirements',
    intro: 'Think of coding standards like building codes for software. They keep results reliable and traceable, which protects patients and meets regulatory expectations. Even small errors can damage data integrity, so structure and documentation are essential.',
    body: 'In clinical programming, how we write code matters as much as what it produces. A consistent SAS structure across studies drives quality, efficiency, and compliance. Think of it like a well-organized recipe book that any chef can follow.',
    steps: [
      {
        name: 'Header',
        analogy: 'The nutrition label',
        description: 'Capture purpose, source data ingredients, and the exact SAP requirements for traceability.',
      },
      {
        name: 'Data Prep',
        analogy: 'Prep work',
        description: 'Clean and standardize early. Set formats and lengths, apply population filters, and build a stable base for analysis.',
      },
      {
        name: 'Analysis',
        analogy: 'The cooking process',
        description: 'Use modular DATA steps and validated PROCs. Keep logic simple and verifiable for reviewers.',
      },
      {
        name: 'Output',
        analogy: 'Plating and presentation',
        description: 'Create audit-ready results with PROC REPORT and ODS so tables match shells exactly.',
      },
    ],
    docRequirements: [
      { item: 'Program headers', analogy: 'The recipe card', description: 'State what the program does, inputs, author, and date so anyone knows what and why.' },
      { item: 'Inline comments', analogy: 'The cooking tips', description: 'Explain tricky steps and logic so the next programmer can follow.' },
      { item: 'Change logs', analogy: 'The revision history', description: 'Record what changed, when, and why to track evolution over time.' },
      { item: 'Variable labels', analogy: 'The ingredient tags', description: 'Clearly label variables so their meaning is obvious without digging into data.' },
    ],
  },

  macros: {
    heading: 'Macro Libraries and Reusable Code',
    intro: 'Think of macro libraries like a master chef\'s collection of signature recipes. Instead of recreating complex dishes from scratch every time, you have pre-tested, perfected templates that guarantee consistent, high-quality results.',
    whatAreMacros: 'SAS Macros are reusable code presets that automate repetitive tasks. It\'s like using a bread machine instead of kneading by hand: one macro call replaces many lines of code and keeps things consistent.',
    benefits: 'A macro is like a master key for your study. One call does the heavy lifting. You save time, cut human error with battle-tested logic, and produce polished, uniform outputs that help regulatory submissions.',
    comparison: {
      traditional: {
        label: 'Traditional Method',
        description: 'You handwrite the same letter repeatedly. Building an adverse events table means coding the full PROC FREQ each time with all names and options — slow and error-prone across many studies.',
        code: `/* TRADITIONAL: Repeated manually each time */\nPROC FREQ DATA=ADAE_STUDY1;\n    TABLES AEDECOD / LIST MISSING;\n    WHERE TRTEMFL='Y';\nRUN;\n\nPROC FREQ DATA=ADAE_STUDY2;\n    TABLES AEDECOD / LIST MISSING;\n    WHERE TRTEMFL='Y';\nRUN;\n/* ... repeated for every study */`,
      },
      macro: {
        label: 'Macro Method',
        description: 'You create a smart template once and just fill in the blanks. One update to the macro updates every use, reducing rework and typos.',
        code: `/* MACRO: Define once, use everywhere */\n%MACRO AE_FREQ(dataset=, outname=);\n    PROC FREQ DATA=&dataset.;\n        TABLES AEDECOD / LIST MISSING;\n        WHERE TRTEMFL='Y';\n    RUN;\n%MEND AE_FREQ;\n\n/* Now call for each study: */\n%AE_FREQ(dataset=ADAE_STUDY1, outname=t_ae_1);\n%AE_FREQ(dataset=ADAE_STUDY2, outname=t_ae_2);`,
      },
    },
  },

  gpp: {
    heading: 'Good Programming Practices (GPP)',
    intro: 'Think of GPP like food safety standards in a restaurant kitchen — essential practices that ensure your "product" is safe for consumption by regulatory reviewers and protects patient safety.',
    whyMatters: 'GPP ensures every line of code can be traced, validated, and understood by others. Just like a recipe must be followable by any chef, your code must be reproducible by any programmer to maintain the integrity that keeps patients safe.',
    principles: [
      {
        id: 'readability',
        name: 'Readability',
        subtitle: 'Clear Communication',
        description: 'Write code that others can easily understand — like writing clear instructions that any team member can follow.',
        without: `DATA TEST; SET DATA1; IF X=1\nTHEN Y=2; RUN;`,
        with: `/* CREATE ANALYSIS DATASET WITH TREATMENT FLAGS */\nDATA ANALYSIS_POPULATION;\n    SET DEMOGRAPHICS_RAW;\n    /* ASSIGN TREATMENT GROUP PER RANDOMIZATION SCHEDULE */\n    IF TREATMENT_CODE = 1 THEN TREATMENT_GROUP = "ACTIVE DRUG";\n    ELSE IF TREATMENT_CODE = 2 THEN TREATMENT_GROUP = "PLACEBO";\nRUN;`,
      },
      {
        id: 'traceability',
        name: 'Traceability',
        subtitle: 'The Paper Trail',
        description: 'Every number in your output must be traceable back to raw data, with clear documentation of derivations and data sources.',
        without: `/* WHERE DID THIS CALCULATION COME FROM? */\nMEAN_CHANGE = -45.2;`,
        with: `/* MEAN CHOLESTEROL CHANGE FROM BASELINE TO WEEK 12 */\n/* SOURCE: ADLB.CHG WHERE PARAMCD='CHOL' AND AVISITN=12 */\n/* DERIVATION PER STATISTICAL ANALYSIS PLAN SECTION 9.3.2 */\nPROC MEANS DATA=ADLB_ANALYSIS;\n    WHERE PARAMCD='CHOL' AND AVISITN=12 AND FASFL='Y';\n    VAR CHG;\nRUN;`,
      },
      {
        id: 'robustness',
        name: 'Robustness',
        subtitle: 'Defensive Programming',
        description: 'Code should handle unexpected situations gracefully — like having backup plans when things don\'t go as expected.',
        without: `/* PROGRAM CRASHES IF DIVISION BY ZERO */\nPERCENTAGE = (EVENTS / TOTAL) * 100;`,
        with: `/* HANDLE MISSING OR ZERO DENOMINATORS */\nIF TOTAL > 0 AND TOTAL NE . THEN\n    PERCENTAGE = (EVENTS / TOTAL) * 100;\nELSE\n    PERCENTAGE = .;\n    /* LOG UNEXPECTED DATA FOR REVIEW */\nIF TOTAL = 0 THEN PUT "WARNING: ZERO TOTAL PATIENTS IN GROUP " GROUP=;`,
      },
      {
        id: 'efficiency',
        name: 'Efficiency',
        subtitle: 'Smart Resource Use',
        description: 'Use WHERE instead of IF for subsetting, leverage CLASS statements, and employ reusable macros.',
        without: `/* INEFFICIENT: READS ALL DATA THEN FILTERS */\nDATA SUBSET;\n    SET LARGE_DATASET;\n    IF TREATMENT='ACTIVE';\nRUN;\nPROC SORT; BY AGE; RUN;\nPROC MEANS; BY AGE; RUN;`,
        with: `/* EFFICIENT: FILTERS DURING READ, AVOIDS UNNECESSARY SORT */\nPROC MEANS DATA=LARGE_DATASET;\n    WHERE TREATMENT='ACTIVE';\n    CLASS AGE;  /* NO SORTING REQUIRED */\n    VAR EFFICACY_SCORE;\nRUN;`,
      },
    ],
  },
}
