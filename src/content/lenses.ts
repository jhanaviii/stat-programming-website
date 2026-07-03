export type LensId = 'plain' | 'cs' | 'lifesci' | 'business'

export interface LensAnalogy {
  concept: string
  plain: string
  cs: string
  lifesci: string
  business: string
}

export const lensLabels: Record<LensId, string> = {
  plain: 'Plain',
  cs: 'CS / Tech',
  lifesci: 'Life Sciences',
  business: 'Business',
}

export const lensAnalogies: LensAnalogy[] = [
  {
    concept: 'clinical-trial',
    plain: 'A strictly controlled experiment to test whether a new drug works and is safe, before it can be sold.',
    cs: 'Like a large-scale A/B test with regulatory oversight — treatment arm vs. control arm, with rigorous statistical significance requirements.',
    lifesci: 'A phased experimental protocol — pre-clinical, Phase I–III — governed by GCP, ICH guidelines, and regulatory review before market authorization.',
    business: 'A multi-million dollar product validation process that determines whether a compound can be commercialized — the entire pipeline hinges on these results.',
  },
  {
    concept: 'stat-programmer-role',
    plain: 'The person who turns raw patient data into the clean, organized reports that regulators use to approve medicines.',
    cs: 'Think of it as a data engineering + MLOps role for regulated environments — ETL pipelines (SDTM), feature engineering (ADaM), and report generation (TFLs), all with audit trails.',
    lifesci: 'The bridge between clinical data management and statistical analysis — translating raw clinical observations into analysis-ready datasets per CDISC standards.',
    business: 'The role that converts raw clinical data into the regulatory deliverables that either get a drug approved or don\'t — directly affecting billions in revenue and patient lives.',
  },
  {
    concept: 'cdisc-standards',
    plain: 'A universal format so that every pharmaceutical company organizes their data the same way, making it easy for regulators to review.',
    cs: 'Like REST API standards for data exchange — CDISC is the OpenAPI spec for clinical trial data, ensuring any consumer (FDA, EMA) can parse any submission.',
    lifesci: 'The standardized data model for clinical trials — CDASH for collection, SDTM for tabulation, ADaM for analysis — mandated by FDA since 2016 for all new submissions.',
    business: 'The industry compliance framework that enables global regulatory submissions. Non-compliance means rejection; CDISC fluency is a core business requirement.',
  },
  {
    concept: 'sdtm-adam',
    plain: 'SDTM organizes raw data into labeled categories. ADaM takes that and adds the calculations researchers need to analyze results.',
    cs: 'SDTM = normalized relational schema (raw facts, no derived columns). ADaM = analytics mart (denormalized, with computed columns like BASE, CHG, PCHG, analysis flags).',
    lifesci: 'SDTM documents clinical observations verbatim per domain (DM, AE, LB). ADaM derives analysis variables — AVAL, CHG from baseline, population flags — ready for statistical testing.',
    business: 'SDTM is your source-of-truth data warehouse; ADaM is the business intelligence layer that supports the statistical analysis plan and regulatory decision-making.',
  },
  {
    concept: 'validation',
    plain: 'Double-checking every calculation independently to make sure no mistakes slip through — because errors here affect patient safety.',
    cs: 'Independent test suite written by a second engineer, then compared against the original output — like contract testing where both sides must match exactly.',
    lifesci: 'GCP-mandated independent programming: two statisticians derive the same results through different code paths, then PROC COMPARE confirms datasets are identical.',
    business: 'A mandatory quality gate equivalent to financial audit — regulators require documented evidence of independent verification before accepting any submission.',
  },
  {
    concept: 'ectd-submission',
    plain: 'A standardized digital package containing everything the regulator needs to review a drug — like a very organized, very important briefcase.',
    cs: 'Like a versioned, structured deployment artifact (think: Docker image manifest + documentation) submitted to a regulatory registry. Each module has a defined schema.',
    lifesci: 'The Electronic Common Technical Document — the global standard for NDA/MAA submissions. Organized in five modules covering administrative, quality, safety, and efficacy data.',
    business: 'The final deliverable of a clinical development program — a multi-gigabyte structured dossier that, if approved, represents billions in addressable market value.',
  },
]
