export interface ResourceLink {
  name: string
  description: string
  url: string
  type: 'standard' | 'regulatory' | 'learning' | 'tool'
  recommended?: boolean
}

export const resources: Record<string, ResourceLink[]> = {
  standards: [
    {
      name: 'CDISC',
      description: 'Official CDISC standards, including SDTM, ADaM, CDASH, and Define-XML specifications.',
      url: 'https://www.cdisc.org',
      type: 'standard',
      recommended: true,
    },
    {
      name: 'CDISC Library',
      description: 'Machine-readable CDISC standards and Controlled Terminology in a single API.',
      url: 'https://library.cdisc.org',
      type: 'standard',
    },
    {
      name: 'SDTM Implementation Guide',
      description: 'The essential reference for creating SDTM datasets. Familiarize before attempting any mappings.',
      url: 'https://www.cdisc.org/standards/foundational/sdtm',
      type: 'standard',
      recommended: true,
    },
    {
      name: 'ADaM Implementation Guide',
      description: 'Your guide to building analysis-ready datasets, parallel to the SDTM IG.',
      url: 'https://www.cdisc.org/standards/foundational/adam',
      type: 'standard',
      recommended: true,
    },
  ],
  regulatory: [
    {
      name: 'FDA Study Data Standards',
      description: 'FDA technical standards for PDUFA submissions — required reading for US submissions.',
      url: 'https://www.fda.gov/industry/fda-data-standards-advisory-board/study-data-standards-resources',
      type: 'regulatory',
      recommended: true,
    },
    {
      name: 'ICH Guidelines',
      description: 'International harmonization guidelines governing clinical trial conduct and data requirements.',
      url: 'https://www.ich.org/page/efficacy-guidelines',
      type: 'regulatory',
    },
    {
      name: '21 CFR Part 11',
      description: 'FDA electronic records and signatures requirements — the legal framework for digital data integrity.',
      url: 'https://www.ecfr.gov/current/title-21/chapter-I/subchapter-A/part-11',
      type: 'regulatory',
    },
  ],
  learning: [
    {
      name: 'LexJansen',
      description: 'The largest free archive of SAS and statistical programming papers from PharmaSUG, SUGI, SGF, and PhUSE conferences.',
      url: 'https://www.lexjansen.com',
      type: 'learning',
      recommended: true,
    },
    {
      name: 'PharmaSUG',
      description: 'Pharmaceutical SAS Users Group — conference papers covering real-world clinical programming challenges.',
      url: 'https://www.pharmasug.org',
      type: 'learning',
    },
    {
      name: 'PhUSE',
      description: 'Pharmaceutical Users Software Exchange — collaborative working groups and papers on data standards and programming.',
      url: 'https://phuse.global',
      type: 'learning',
    },
    {
      name: 'Certara',
      description: 'Training and consulting resources covering CDISC, clinical data management, and regulatory submissions.',
      url: 'https://www.certara.com',
      type: 'learning',
    },
  ],
  tools: [
    {
      name: 'Pinnacle 21',
      description: 'The industry-standard CDISC validation tool — validates SDTM and ADaM datasets against FDA/PMDA conformance rules.',
      url: 'https://www.pinnacle21.com',
      type: 'tool',
      recommended: true,
    },
    {
      name: 'AZ ChatGPT / Internal AI Tools',
      description: 'AstraZeneca\'s internal AI tools for supporting programming and documentation tasks.',
      url: '#',
      type: 'tool',
    },
  ],
}
