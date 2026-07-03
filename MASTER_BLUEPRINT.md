# The Data Journey — Master Creative-Direction Blueprint
### A flagship scrollytelling experience on Statistical Programming in Clinical Trials

**Document type:** Creative direction + UX/IA architecture + implementation handoff
**Status:** Master blueprint (design only — no implementation)
**Working title:** *The Data Journey: From Patient to Approval*
**Audience to design for:** Entry-level statistical programmers · software engineers moving into pharma · non-technical AZ/business staff · adjacent life-science professionals
**Reference quality bar:** Linear · Stripe Docs · Vercel · Framer · Apple product pages · premium scientific publications (Distill.pub, Nature features, Pudding.cool)
**Anti-patterns to avoid:** corporate training portal · documentation site · university assignment · Bootstrap template · slide deck

> **Reading note for the implementer (Claude Sonnet):** This document is the single source of truth for *experience, structure, and visual language*. The literal copy lives in the supplied Word doc (Sections 1–2) and PDF (Sections 3–5) and **must not be rewritten**. Everything below tells you how to *frame, sequence, illustrate, and animate* that copy — not what to say.

---

## 0. The Big Idea (the spine of the whole experience)

Every section of the source content already shares one hidden through-line: **a single data point travels from a patient's body to a regulator's approval.** Mrs. Johnson's blood pressure reading (128/82) is captured in Section 1, standardized in Section 2, programmed in Section 3, validated in Section 4, and submitted in Section 5.

**We make that journey the literal narrative spine of the site.**

- The site is framed as **"The Data Journey"** — a continuous left-to-right / top-to-bottom progression of one data point through five transformation stages.
- A **persistent progress rail** (a thin "data vein" running down the left edge on desktop) shows where the reader is on the journey: `Captured → Standardized → Programmed → Validated → Submitted`.
- This satisfies the brief's "journey-based narrative" and "follow a clinical trial from protocol → submission" requirements, and it gives a *non-linear-feeling* spine to linear content (which the discussion notes explicitly asked for: "the flow should be innovative, not a copy-pasted index").

**The four audiences are served by an optional "lens" system, not by four separate paths.** A floating control lets the reader switch perspective — *Plain · CS/Tech · Life Sciences · Business* — which reveals contextual analogy callouts inline ("It's like building an API for drug approval" / "translating medical stories into regulatory language"). This delivers the "persona-based" and "parallel worlds" requests **without fragmenting the single story** (the brief warned against generic glossary sections and siloed paths).

**SDLC as a recurring motif.** The discussion notes repeatedly ask to relate everything to the software development lifecycle. We thread a quiet **"SDLC mirror"** band into each section — a slim parallel track showing `Requirements → Design → Build → Test → Deploy` mapped to `Protocol → SDTM/ADaM spec → SAS programming → Validation → Submission`. It is a motif, not a section.

---

# 1. INFORMATION ARCHITECTURE

The site is **one continuous page** (scrollytelling) with six anchored chapters plus hero and footer. Anchors map to the five-stage data journey. Below, each section's purpose, learning objective, narrative role, emotional role, and ideal reading flow.

### Hero — "Your Data Journey Begins"
- **Purpose:** Establish stakes and the human story in 8 seconds; orient all four audiences.
- **Learning objective:** Understand that a statistical programmer sits at the center of turning a molecule into an approved medicine.
- **Narrative role:** The cold open. Introduces the Alzheimer's molecule → medication arc and the single-data-point promise.
- **Emotional role:** Awe + significance ("the work you're about to learn saves lives").
- **Ideal reading flow:** One sentence of stakes → one line of role → a single scroll cue. No menus competing for attention.

### Section 1 — The Clinical Trial World & Your Data's Journey
- **Purpose:** Build the world. What a clinical trial is, where the stat programmer sits, who the stakeholders are, and how raw data is born (Protocol, CRF, CDASH, EDC, CDMS).
- **Learning objective:** The reader can name the trial lifecycle phases, the key stakeholders (Sponsor, CRO, FDA/EMA/PMDA/MHRA), and how a data point enters the system.
- **Narrative role:** Exposition + the "ordinary world." Ends with the Mrs. Johnson micro-story that hands the data point to the programmer.
- **Emotional role:** Curiosity and grounding. "I can see the map now."
- **Ideal reading flow:** Wide-world → zoom to the programmer's desk → zoom further to one patient's reading. Funnel from macro to micro.

### Section 2 — Data Transformation & Standardization
- **Purpose:** The CDISC pipeline — why standards exist, CDASH → SDTM → ADaM → TFLs, Controlled Terminology, domains, variable roles, key datasets, the evidence package.
- **Learning objective:** The reader can trace one variable from raw EDC export through SDTM, into ADaM (BASE/AVAL/CHG), and out as a TFL.
- **Narrative role:** Rising action — the transformation engine. This is the conceptual heart.
- **Emotional role:** "Aha — chaos becomes order." Satisfaction of a system clicking into place.
- **Ideal reading flow:** Problem (data chaos) → solution (CDISC) → the pipeline as a conveyor → drill into each stage → emerge with the finished evidence package.

### Section 3 — SAS Programming (Statistical Programming Blog)
- **Purpose:** The craft. Why SAS, the four core PROCs, code structure, documentation, macro libraries, Good Programming Practice.
- **Learning objective:** The reader recognizes PROC FREQ/MEANS/SQL/REPORT by purpose and understands what good, traceable code looks like.
- **Narrative role:** The hands-on chapter — we move from *what* to *how*. The reader picks up the tools.
- **Emotional role:** Empowerment and craftsmanship ("the LEGO factory," "the recipe book").
- **Ideal reading flow:** Why-SAS argument → the four tools as a toolkit grid → code as a structured recipe → reusability → GPP shown as before/after pairs.

### Section 4 — Validation & Quality Control
- **Purpose:** The conscience. Why validation matters, the five steps, validation methods, tools (PROC COMPARE, Pinnacle 21), risk-based validation, QA standards (GCP/ALCOA, ICH, 21 CFR Part 11), audit trails.
- **Learning objective:** The reader understands independent programming, the risk matrix, and what regulators require for trust.
- **Narrative role:** The stakes-raiser — "now we make sure it's *right*, because lives depend on it."
- **Emotional role:** Gravity and trust. The most serious chapter; patient safety foregrounded.
- **Ideal reading flow:** The "second pilot" hook → why critical → the 5 steps as a checklist → methods → the risk matrix as an interactive grid → standards as pillars.

### Section 5 — Regulatory Submission & Approval
- **Purpose:** The destination. The eCTD package, Define-XML, XPT, reviewer's guide, validation of metadata, the submission process, FDA/EMA review, timeline, and the programmer's role in queries.
- **Learning objective:** The reader can describe what goes into a submission, how it's organized, and what happens during review.
- **Narrative role:** Climax + resolution. The data point reaches the judges; the molecule from the hero becomes a medicine.
- **Emotional role:** Arrival, pride, closure — and a callback to the opening promise.
- **Ideal reading flow:** The "standard briefcase" hook → package contents → Define-XML as the map → the submission gateway → timeline to approval → the loop closes back to the hero.

### Footer — Resources & Continue the Journey
- **Purpose:** Credible, non-listy resource hub (CDISC, FDA, lexjansen, IGs) and gentle next steps.
- **Narrative role:** Denouement. Hands the reader forward.
- **Emotional role:** Trust and momentum.

### How the sections connect into one story
The five sections are the **five verbs of the data point**: it is **captured** (1), **standardized** (2), **programmed** (3), **validated** (4), and **submitted** (5). Each section ends with a one-line *handoff sentence* that the source already contains (e.g., Section 1's "This is where your work begins…"; Section 2's "That's where SAS programming, validation, and submission come in"). We elevate those existing handoff lines into **full-bleed transition moments** so the seams between chapters feel like chapters of one book, not separate pages.

---

# 2. VISUAL STORYTELLING STRATEGY

The experience should read like a **premium long-form scientific feature** — generous, confident, paced like an Apple product page but with the intellectual density of Distill.pub.

### How the page opens
- A near-silent hero: deep, dark "lab" canvas, a single luminous data point (a soft glowing dot) suspended in space. The Alzheimer's-molecule sentence types/fades in. The data point is the protagonist — it will reappear at every transition.
- No navigation chrome on first paint except a faint scroll cue. The world earns attention before asking for it.
- On first scroll, the data point **travels down into the progress rail**, seeding the "data vein" that accompanies the reader the rest of the way.

### How the reader progresses
- **Vertical scroll is the time axis.** Downward = forward in the data journey.
- Each section opens with a **chapter title moment** (full viewport, large numeral, one-line promise) → settles into **content zones** of varying rhythm → closes with a **transition bridge** carrying the data point to the next stage.
- The persistent left rail fills as the reader descends, and the active stage label brightens. This is the reader's "you are here" on the journey map.

### Where visual breathing spaces occur
- **Between every major sub-concept**, insert a full-width quiet band: dark or tinted, one short pull-quote or a single illustration, lots of negative space. These act as palate cleansers after dense tables (the source is table-heavy in Sections 1–2 and code-heavy in Section 3).
- After each heavy artifact (a big table, a code block), give at least one full "rest" band before the next demand on attention.

### Where illustrations appear
- **Section openers** (one hero illustration per chapter — the iconic image of that stage).
- **At each conceptual pivot** where the source currently has `[[IMAGE]]` placeholders (Sections 1–2 already ship 18 images; treat these as the anchors and frame them beautifully).
- **For Sections 3–5**, at every concept that is currently text-only and abstract (PROCs, macro reuse, the risk matrix, eCTD modules, Define-XML traceability) — see Section 5 of this blueprint for the full illustration system.

### Where large transitions occur
- The **five chapter boundaries** are the big transitions. Each is a full-bleed moment where the glowing data point morphs to represent its new state (raw dot → standardized cube → code glyph → checkmarked/validated token → sealed submission packet).

### Where dramatic moments occur
1. **Hero reveal** — the molecule-to-medicine promise.
2. **The Mrs. Johnson data trace** (end of Section 1) — slow, cinematic, single data point validated in real time.
3. **The CDISC conveyor** (Section 2) — chaos resolving into ordered boxes; the signature "wow" interaction.
4. **The before/after GPP reveal** (Section 3) — messy code transforming into clean, documented code.
5. **The risk matrix** (Section 4) — an interactive 3×3 grid that lights up; gravity moment about patient safety.
6. **Approval** (end of Section 5) — the data point arrives, the hero's molecule visibly becomes an approved medicine; quiet triumph and loop-closure.

### The "premium publication" feel
Achieved through: extreme typographic discipline, oversized section numerals, restraint with color (color is *information*, not decoration), consistent 8px rhythm, slow confident motion, and never more than one "hero" element competing for attention per viewport.

---

# 3. DESIGN SYSTEM

> Every decision below is justified against the content's nature: high-stakes, regulated, precise, but being taught to nervous newcomers. The system must feel **trustworthy + precise** (pharma/regulatory) yet **warm + approachable** (newcomer-friendly).

### 3.1 Color philosophy
**Concept: "Clinical Light in a Dark Lab."** A predominantly deep, calm dark canvas (the lab at night, focus mode — à la Linear/Vercel) punctuated by a single luminous accent that *is the data point*. Color carries meaning across the journey.

- **Canvas / base:** very dark desaturated navy-slate (near-black with a cool bias) for the immersive stretches; an off-white "paper" mode for the dense reading/table zones to maximize legibility. The page alternates between these two grounds to create rhythm (dark = cinematic/transition; light = study/read).
- **Primary accent — "Signal" (the data point):** a single vivid, slightly clinical cyan-teal. Used for the data point, active rail state, key highlights, links. Scarce by design.
- **Stage-coded hues (subtle):** each of the 5 stages gets a *quiet* tint applied only to its numeral, rail segment, and section opener glow — Capture (teal), Standardize (indigo), Program (violet), Validate (amber — caution/checking), Submit (green — approval/go). This lets the reader feel progress chromatically without rainbow clutter.
- **Semantic colors:** amber = validation/caution/queries; green = pass/approved/identical; red = error/red-flag (used only in validation "without GPP" / PROC COMPARE "values differ" moments). These map directly to the source content's own metaphors (red flags, clean logs, "datasets identical").
- **Why:** The dark, restrained palette signals premium software (Linear/Vercel), not a corporate LMS. The single accent enforces hierarchy. The semantic + stage hues turn color into a *teaching tool* — exactly the brief's request that "technical terms flow within context."

> **Accessibility rule:** never encode meaning in color alone. Pair every semantic color with an icon or label (✓ pass, ✕ differ). Maintain WCAG AA contrast in both dark and light grounds.

### 3.2 Typography hierarchy
A **two-typeface system** plus a mono for code:

- **Display / Headlines:** a refined contemporary sans with character (geometric-humanist, à la the Inter/General-Sans/Söhne family feel). Used large and confident for section numerals and chapter titles.
- **Body / Reading:** a highly legible humanist sans optimized for long-form at 18–20px; generous line-height (1.6–1.7). The dense source copy demands comfort.
- **Monospace:** a premium code mono (à la JetBrains Mono / Berkeley Mono feel) for all SAS code, PROC names, variable names (USUBJID, AVAL, CHG), and dataset names. **Every technical token that appears inline in prose is set in mono** — this is how we make "glossary in context" work without a glossary section.

**Hierarchy scale (suggested, fluid/clamped):**
- Hero statement: 56–88px, tight tracking.
- Section numeral: 120–200px ghosted background numeral (01–05).
- Chapter title (H1): 40–64px.
- Sub-section (H2): 28–36px.
- Concept heading (H3): 20–24px.
- Body: 18–20px.
- Caption / footnote / source line: 13–14px, slightly muted.
- Code: 14–16px mono.

**Why:** Oversized numerals + restrained body is the Stripe/Apple editorial signature. Mono-for-terms makes jargon feel intentional and learnable rather than intimidating.

### 3.3 Spacing system
- **8px base grid.** All spacing in multiples of 8 (4 allowed for fine type adjustments).
- **Section vertical rhythm:** chapter openers get 160–200px top/bottom padding; content zones 80–120px between sub-concepts; breathing bands 200px+.
- **Measure:** body text capped at ~68–72 characters per line for readability.
- **Why:** The single most important lever for "premium vs. cramped." The brief's own good-practices doc stresses white space; we make it systematic.

### 3.4 Layout philosophy
- **A 12-column grid** with a strong central reading column (cols 3–10) for prose, and the ability to break full-bleed (cols 1–12) for illustrations and transitions.
- **Asymmetry as a tool:** alternate text-left/visual-right and visual-left/text-right to avoid monotony (the brief explicitly demands "avoid repetitive layouts").
- **Sticky-scroll (pinned) sequences** for the heavy pipelines: the visual pins while explanatory steps scroll past (used for the CDISC pipeline, the SDTM→ADaM→TFL flow, the eCTD modules). This is the core scrollytelling mechanic.
- **Z-pattern restraint:** one focal element per viewport.

### 3.5 Image treatment (Sections 1–2 supplied images)
The 18 supplied images vary in origin and may not be uniform. Standardize them:
- **Framed "specimen" treatment:** each image sits in a consistent rounded container with a subtle 1px border, soft inner shadow, and a small caption bar. Treat each like a slide under glass.
- **Duotone/wash option:** where supplied images clash chromatically, apply a subtle unifying tint overlay (very low opacity teal/slate) so they read as one family. Provide a toggle in design so jarring screenshots can opt out.
- **Always captioned** with a short descriptor + (where useful) a "you are here" micro-label tying it to the journey stage.
- **Why:** Supplied images are the biggest threat to a premium feel; a strict, uniform frame system rescues them.

### 3.6 Table treatment (critical — the source is table-heavy)
Sections 1–2 contain multiple 3-column reference tables (Protocol components, CDASH elements, CDISC standards, Controlled Terminology, ADaM variables). Section 4 has the risk matrix and methods-by-risk tables.
- **No default HTML tables.** Render as **"data cards / definition rows":** each row is a quietly bordered band with the term (mono, accent) on the left, and the explanation columns as cleanly aligned cells. On mobile they stack to labeled key-value pairs.
- **Zebra by negative space, not by heavy fills.** Use hairline dividers and generous cell padding (min 16–20px).
- **First column = the "term" column**, always emphasized (mono + accent), because these tables are functionally glossaries — this is how we satisfy "natural keyword inclusion."
- **The risk matrix (Section 4)** becomes an interactive 3×3 heat-grid, not a table (see illustrations).
- **Why:** Tables are where documentation sites look cheap. Reframing them as designed definition systems is the difference between "docs" and "publication."

### 3.7 Card treatment
- **Elevation through contrast, not drop-shadows.** Cards are defined by a subtle surface lift (slightly lighter/darker than canvas) + 1px hairline border + generous radius (12–16px).
- **Three card archetypes:** (a) *Concept card* (icon + title + 1-line), (b) *Tool card* (for the 4 PROCs — larger, with a mini code peek), (c) *Stakeholder/standard card* (for GCP/ICH/21 CFR pillars).
- **Hover:** a quiet 2–4px rise + border brightening to accent. Never bouncy.

### 3.8 Callout treatment
Callouts are how we teach without breaking the source copy. Four distinct, restrained styles:
- **Analogy callout (the "lens" content):** left-accent-bar card, icon = persona (CS/Life-Sci/Business), holds the analogies ("like building an API for drug approval"). Tinted by active lens.
- **Definition / term callout:** mono term + plain-language gloss; used for first appearance of jargon (USUBJID, eCTD, ALCOA). Inline, light.
- **Safety / regulatory callout:** amber left bar, subtle warning glyph — for patient-safety and compliance emphases (21 CFR Part 11, "even small errors damage data integrity").
- **Pull-quote:** large, centered, no box — for the source's strongest lines ("at its heart sits the statistical programmer").
- **Why:** Distinct visual grammar lets the reader instantly know "this is an aside / analogy / warning" — supporting the multi-audience goal.

### 3.9 Section transitions
- **The morphing data point** carries between chapters (raw dot → cube → code glyph → ✓ token → sealed packet).
- Ground **flips** between dark and light at chapter boundaries to reset attention.
- A brief full-bleed "bridge" panel holds the source's existing handoff sentence as a large pull-quote.

### 3.10 Visual rhythm
The whole page should breathe in a repeating measure:
`Chapter opener (dramatic, dark) → read zone (light, dense) → breather (dark, quiet) → interactive/pinned set-piece → read zone → breather → bridge → next chapter.`
No two consecutive viewports should have the same layout weight. Density and calm must alternate — this is the antidote to "PowerPoint" and "documentation site."

---

# 4. LAYOUT ARCHITECTURE (section by section)

> Goal: deliberate variety. Each chapter uses a *different* dominant layout mechanic so the reader never feels they're scrolling a template.

### HERO — Cinematic cold open
- **Layout:** Full-viewport dark canvas, centered. Single glowing data point above a one-line statement; ghost scroll cue at bottom. Optional ultra-subtle particle/grid background.
- **Hierarchy:** Statement > data point glow > scroll cue. Nothing else.
- **Pacing:** Slow. Holds for a beat before anything moves.
- **Content grouping:** One idea only — the stakes and the protagonist.
- **Reading experience:** Awe, focus, "this is serious and beautiful."

### SECTION 1 — "Funnel from world to patient" (macro→micro)
- **Dominant mechanic:** A **zoom-in narrative**. Layout starts wide (full-bleed ecosystem visuals) and progressively narrows the reading column as we zoom from industry → team → single patient.
- **Hierarchy:** Trial-phases pipeline (full width) → stakeholder map → Protocol table (definition-row treatment) → CRF/CDASH/EDC sequence → the Mrs. Johnson trace (pinned mini-scrollytelling at the bottom).
- **Pacing:** Opens broad and slow, accelerates through the blueprint concepts, then *slows dramatically* for the single-data-point trace.
- **Content grouping:** "The World" (trial, stakeholders) | "The Blueprints" (Protocol, CRF, CDASH, EDC, CDMS) | "One Data Point" (Mrs. Johnson).
- **Reading experience:** Orientation → grounding → an emotional, concrete payoff that hands off to Section 2.

### SECTION 2 — "The conveyor" (pinned horizontal pipeline)
- **Dominant mechanic:** A **pinned/sticky pipeline**. The CDISC conveyor (CDASH → SDTM → ADaM → TFLs) pins to the viewport while steps and explanations scroll through; the data cube visibly transforms at each station.
- **Hierarchy:** Why-CDISC problem panel → the pinned pipeline set-piece → drill-down zones for Domains, Variable Roles, ADaM datasets (ADSL/BDS/OCCDS/ADTTE), Controlled Terminology table → TFL "evidence package" reveal.
- **Pacing:** Big set-piece up front, then methodical drill-downs, then a satisfying assembly into the evidence package.
- **Content grouping:** Problem | Pipeline | SDTM (domains, roles) | ADaM (the four datasets) | TFLs (tables/listings/figures).
- **Reading experience:** The "chaos → order" aha. The intellectual peak of the site.

### SECTION 3 — "The workshop" (toolkit grid + code as recipe)
- **Dominant mechanic:** A **toolkit grid** for the four PROCs, then **annotated code panels** and **before/after diptychs**.
- **Hierarchy:** Why-SAS argument (4 reasons as cards: LEGO factory, Consistency, Safety, Shipping Container) → the 4-PROC toolkit grid (each opens to syntax + plain-language explanation) → code-structure "recipe" diagram (Header→Prep→Analysis→Output) → macro reuse (traditional vs. macro diptych) → GPP shown as **side-by-side Without/With code panels** (Readability, Traceability, Robustness, Efficiency).
- **Pacing:** Confident and modular — feels like opening drawers in a workbench. Code blocks are set-pieces, each isolated in its own breathing zone.
- **Content grouping:** Why SAS | The Four Tools | Structure & Docs | Reuse | Good Practice.
- **Reading experience:** Hands-on empowerment. "I could start to read this code."

> **Code rendering rule:** the source PDF's code is shown in a stylized clinical font; render the *real* SAS syntax (PROC FREQ DATA=…; TABLES…; RUN;) in premium mono with subtle syntax-token coloring, line numbers, a faux window chrome, and — for GPP — a two-pane Without/With comparison with red/green edge accents. Never auto-format away the source's intent; preserve exact statements.

### SECTION 4 — "The conscience" (checklist + interactive matrix + pillars)
- **Dominant mechanic:** A **vertical checklist scroll** for the 5 steps, an **interactive 3×3 risk matrix**, and a **pillars row** for QA standards.
- **Hierarchy:** "Second pilot" hook (full-bleed, grave) → why-critical → the 5 steps (numbered, each reveals on scroll, with the data-trap + PROC COMPARE code where the source has it) → validation methods (Independent Programming vs Peer Review — a two-accountants diptych) → **the risk matrix set-piece** (hover/scrub cells to see method depth) → Methods-by-Risk-Level cards → QA pillars (GCP/ALCOA, ICH, 21 CFR Part 11) as tall columns → audit-trail/traceability strip.
- **Pacing:** Deliberately heavier and more serious — more weight, darker ground, slower reveals. This chapter should *feel* the gravity of patient safety.
- **Content grouping:** Why validate | The 5 steps | Methods | Risk-based depth | Standards & documentation.
- **Reading experience:** Sobering, trustworthy, rigorous.

### SECTION 5 — "The arrival" (the briefcase + traceability map + timeline)
- **Dominant mechanic:** An **exploded-briefcase diagram** (eCTD), a **traceability map** (Define-XML), and a **horizontal timeline** (submission → approval).
- **Hierarchy:** "Standard briefcase" hook → exploded eCTD package (CSR, Datasets, SDTM/ADaM/TFLs, XPT, Reviewer's Guide as labeled compartments) → Define-XML as the "map/ingredient list" (traceability lines from raw → SDTM → ADaM → table) → metadata validation ("airport scanner") → submission process (FDA vs EMA emphasis) → **the approval timeline** (60-day technical check → review/Q&A → 6–12 months → decision) → **loop closure**: the data point arrives, the hero's molecule becomes an approved medicine.
- **Pacing:** Builds to the climax (approval), then exhales into a calm, proud resolution that echoes the hero.
- **Content grouping:** The Package | Define-XML | Validation of metadata | Submission & review | Timeline | Approval/closure.
- **Reading experience:** Payoff and pride. The reader has traveled the whole journey with the data point.

### FOOTER — "Continue the journey"
- **Layout:** Calm, light or deep-dark, multi-column. Curated resources grouped by intent (Standards: CDISC/CDISC Library/IGs · Regulatory: FDA/ICH · Learning: lexjansen, Certara, Quanticate) — presented as elegant link cards, **not** a raw list. A short "what you now know" recap mapped to the 5 stages. Credits/references.
- **Reading experience:** Trust, momentum, a clean exit.

---

# 5. ILLUSTRATION STRATEGY (Sections 3–5)

**System-wide art direction:** A single coherent **"luminous technical schematic"** language — thin precise strokes, subtle gradients in the stage hue, the recurring glowing data point as a unifying character, isometric or clean 2.5D where structure matters, flat-vector where concept matters. Think Stripe's illustration precision meets a circuit-diagram aesthetic. Every illustration must look like it belongs to the same hand. Dark-ground primary, with light-ground variants.

> Sections 1–2 reuse the 18 supplied images (framed per §3.5). The illustrations below are **new** for Sections 3–5.

### SECTION 3 — SAS Programming illustrations

**3.1 — "The Validated LEGO Factory" (Why SAS hero)**
- *Purpose:* Visualize the four reasons SAS dominates.
- *Teaching objective:* SAS = pre-built, validated, traceable, standard-shipped building blocks.
- *Visual concept:* An isometric conveyor where snap-fit "PROC" bricks assemble into a finished report; a shipping container labeled `.xpt` rolls out the end.
- *Placement:* Section 3 opener, full-bleed.
- *Interaction:* Hovering each of the 4 brick types surfaces its reason (LEGO factory / Consistency / Safety / Shipping Container).
- *Animation:* On scroll, bricks snap together one by one; container seals and ships.

**3.2 — "The Four Tools" (PROC toolkit)**
- *Purpose:* Make the four core PROCs tangible and distinct.
- *Teaching objective:* FREQ = counter, MEANS = averager, SQL = combiner, REPORT = publisher.
- *Visual concept:* Four illustrated "instruments" on a clean workbench — a tally counter (FREQ), a measuring scale (MEANS), a junction/merge node (SQL), a printing press/layout frame (REPORT).
- *Placement:* The toolkit grid in Section 3.
- *Interaction:* Click a tool → card flips to reveal real syntax + the plain-language analogy + a sample output snippet.
- *Animation:* Tools gently idle (counter ticks, scale balances) on hover; selected tool lifts.

**3.3 — "The Recipe Pipeline" (Code structure)**
- *Purpose:* Show the Header → Data Prep → Analysis → Output flow.
- *Teaching objective:* Well-structured SAS reads like a recipe any chef can follow.
- *Visual concept:* A four-station vertical flow with the source's exact metaphors (nutrition label → prep board → cooking pot → plated dish), each station tagged with its programming counterpart.
- *Placement:* After the toolkit, mid-Section 3.
- *Interaction:* Scroll-linked; each station illuminates as the matching explanation enters view.
- *Animation:* Ingredients flow station to station; final plate "shines" when output is ready.

**3.4 — "Mail Merge vs. Handwriting" (Macro reuse)**
- *Purpose:* Contrast traditional repetition with macro reuse.
- *Teaching objective:* One macro call replaces many lines and stays consistent.
- *Visual concept:* Left: a tired hand rewriting the same letter many times. Right: a single template + a "fill the blanks" machine stamping perfect copies.
- *Placement:* Macro Libraries sub-section.
- *Interaction:* A slider/toggle wipes between "Traditional" and "Macro."
- *Animation:* On reveal, the macro side fans out many identical outputs from one source in a satisfying cascade.

**3.5 — "Before / After: Good Programming Practice" (GPP diptychs)**
- *Purpose:* Show GPP's four principles concretely.
- *Teaching objective:* Readability, Traceability, Robustness, Efficiency — visible in code.
- *Visual concept:* Paired code panels (Without = red edge, cramped; With = green edge, commented, spaced), one diptych per principle, using the source's exact code samples.
- *Placement:* GPP sub-section, four stacked set-pieces.
- *Interaction:* A subtle wipe reveals the "With GPP" version; hovering a comment line highlights what improved.
- *Animation:* The transform "tidies" the code (lines align, comments fade in, traceability arrows draw to source).

### SECTION 4 — Validation & QC illustrations

**4.1 — "The Second Pilot" (Validation hero)**
- *Purpose:* Convey independent verification.
- *Teaching objective:* One person's work isn't enough; a second check protects patients.
- *Visual concept:* A cockpit with two seats; two pilots cross-checking one flight plan; runway = the submission ahead.
- *Placement:* Section 4 opener, full-bleed, grave tone.
- *Animation:* Both checklists tick in parallel; when they match, a calm green "cleared for takeoff" state.

**4.2 — "Two Accountants" (Independent programming)**
- *Purpose:* Explain double independent programming + PROC COMPARE.
- *Teaching objective:* Two programmers, different approaches, matching results = high confidence.
- *Visual concept:* Two desks producing the same dataset by different routes, converging on a central PROC COMPARE node that reads "Datasets are identical."
- *Placement:* Validation Methods sub-section.
- *Interaction:* Toggle a deliberate discrepancy to see the node flip to a red "Values differ" flag.
- *Animation:* Two data streams flow inward and lock into a ✓ when identical.

**4.3 — "The Risk Matrix" (signature interactive)**
- *Purpose:* Teach risk-based validation depth.
- *Teaching objective:* Validation effort scales with likelihood × impact.
- *Visual concept:* A 3×3 heat-grid (Likelihood × Impact) using the source's exact High/Medium/Low cells; cells colored by risk; selecting a cell reveals the prescribed methods (e.g., High → double independent coding + PROC COMPARE).
- *Placement:* Center of Section 4 — the chapter's set-piece.
- *Interaction:* Hover/scrub cells → method cards slide in; keyboard-navigable for a11y.
- *Animation:* Grid assembles cell-by-cell on scroll; selected cell lifts and glows in its risk color.

**4.4 — "The Quality Pillars" (QA standards)**
- *Purpose:* Anchor GCP/ALCOA, ICH, 21 CFR Part 11.
- *Teaching objective:* Three standards = the structural framework for trust.
- *Visual concept:* Three tall columns/pillars supporting a "patient safety" beam; each pillar engraved with its standard and the source's analogy (referees / universal outlet / bank vault). ALCOA shown as five inscribed bands on the GCP pillar.
- *Placement:* QA Standards sub-section.
- *Interaction:* Click a pillar → expands its requirements; ALCOA letters illuminate one by one.
- *Animation:* Pillars rise from the floor on reveal; the safety beam settles on top.

**4.5 — "The Black Box / Audit Trail" (traceability)**
- *Purpose:* Visualize audit trails and end-to-end traceability.
- *Teaching objective:* Every change is recorded; every number traces raw → SDTM → ADaM → table.
- *Visual concept:* A flight-recorder "black box" feeding a luminous traceability thread that runs back through the four data stages.
- *Placement:* Documentation Requirements strip.
- *Animation:* The thread "rewinds" from a final table back to the raw data point on scroll.

### SECTION 5 — Submission & Approval illustrations

**5.1 — "The Standard Briefcase" (eCTD hero)**
- *Purpose:* Explain the eCTD as a fixed, standardized container.
- *Teaching objective:* Every submission uses the same folders/tabs so reviewers find things instantly.
- *Visual concept:* An exploded-view premium briefcase with labeled compartments: CSR (the story), Datasets (the proof), SDTM/ADaM/TFLs (the ingredients), XPT (the universal charger), cSDRG/ADRG (reviewer's guide).
- *Placement:* Section 5 opener, full-bleed.
- *Interaction:* Click a compartment → it opens to a one-line plain-language description (from the source).
- *Animation:* Briefcase opens and compartments float into labeled positions on reveal.

**5.2 — "The Map & Ingredient List" (Define-XML)**
- *Purpose:* Show Define-XML as the guide to the data.
- *Teaching objective:* It documents variables, derivations, and origins — removing reviewer guesswork.
- *Visual concept:* A nutrition-label + supply-chain map hybrid: a dataset on a plate, with annotation lines pointing to Variables (labels), Derivations (step-by-step recipe), Origins (supply chain back to nurse/code/lab).
- *Placement:* Define-XML sub-section.
- *Interaction:* Hover a value in the sample dataset → its variable definition, derivation, and origin light up.
- *Animation:* Annotation lines draw outward from the data to the labels.

**5.3 — "The Universal Ruler" (Controlled Terminology link)**
- *Purpose:* Show standardized terminology enabling cross-study comparison.
- *Teaching objective:* "Normal" means the same thing across studies and years (ISO-sizing analogy).
- *Visual concept:* Mismatched size charts snapping onto one universal ruler/measuring tape.
- *Placement:* "Linking to Controlled Terminologies."
- *Animation:* Disparate scales align to a single ruler on scroll.

**5.4 — "The Security Scanner" (metadata validation)**
- *Purpose:* Explain validation of metadata vs. data.
- *Teaching objective:* If Define-XML says "water" but the data is "oil," the alarm fires.
- *Visual concept:* An airport X-ray belt; the Define-XML "declaration" and the actual dataset must match or a red alarm triggers.
- *Placement:* "Validation of Metadata."
- *Interaction:* Toggle a mismatch to trip the scanner.
- *Animation:* Package rides through the scanner; green pass or red alarm.

**5.5 — "Submission to Approval Timeline" (the finish line)**
- *Purpose:* Set realistic expectations of the review timeline.
- *Teaching objective:* ~60-day technical check → detailed review + Q&A → 6–12 months → decision; FDA vs EMA emphasis differs.
- *Visual concept:* A horizontal journey-line with milestone nodes; two subtly diverging lanes (FDA: SDTM/traceability focus; EMA: summaries/narratives) that rejoin at the decision.
- *Placement:* End of Section 5.
- *Interaction:* Scrub the timeline; nodes expand with detail; query "help-desk mode" node shows the programmer's role.
- *Animation:* The data point travels the timeline and, at the end, the hero's molecule transforms into an approved medicine — closing the loop.

**5.6 — "The Loop Closes" (epilogue motif)**
- *Purpose:* Emotional resolution tying back to the hero.
- *Visual concept:* The original glowing data point, now part of a finished medicine box, with a faint trace of its full journey behind it.
- *Placement:* Section 5 → footer bridge.
- *Animation:* A slow, quiet recap of the five stage-icons illuminating in sequence.

---

# 6. MOTION DESIGN STRATEGY

**Philosophy:** *Calm, intentional, physical.* Motion clarifies the data journey; it never decorates. Every animation should feel like it has mass and purpose (Linear/Apple restraint). Nothing bounces, spins, or distracts. Speed is on the slow-confident side.

- **Global easing:** custom ease-out (e.g., cubic ~`0.16, 1, 0.3, 1`) for entrances; symmetric ease-in-out for state changes. Durations 300–600ms for UI, 600–1200ms for set-pieces.
- **Respect `prefers-reduced-motion`:** provide a full reduced mode where reveals become simple fades and all pinned/scroll-scrubbed sequences degrade to static, fully-readable states. Non-negotiable.

**Page load behavior:** A brief, elegant intro — canvas fades from black, the data point ignites, the hero statement fades/letter-settles in. Under ~1s perceived. No spinner, no skeleton theatrics. (The good-practices doc stresses speed: keep this light.)

**Scroll behavior:** Native scroll (never hijacked/smooth-scroll-locked). Scroll *drives* pinned set-pieces (CDISC conveyor, risk matrix, timeline) via scroll progress, but the reader can always scroll freely past. Pin durations are short and clearly bounded so no one feels trapped.

**Section reveals:** Chapter openers fade up with the ghost numeral scaling in slightly; the ground-color flip is a smooth cross-fade. The left rail segment fills as the section enters.

**Image reveals (Sections 1–2):** Framed images fade + rise ~16px with a gentle clip/mask reveal; captions fade in 100ms after. Staggered when multiple appear.

**Illustration reveals (Sections 3–5):** Schematic line-draw (strokes draw in), then fills/glows settle. Scroll-linked where the illustration teaches a sequence (recipe pipeline, traceability rewind).

**Transitions (between chapters):** The morphing data point animates across the bridge; the handoff pull-quote fades in. ~800–1200ms, scroll-triggered, one-shot.

**Hover interactions:** Cards rise 2–4px + border brightens to accent. Tools idle subtly. Links underline-grow. PROC/risk cells lift and glow. All ≤200ms. Touch devices get tap-to-reveal equivalents.

**Micro-feedback:** Toggles (lens switch, GPP wipe, scanner mismatch) animate state clearly but quickly. The lens switch gently re-tints active analogy callouts.

**Performance guardrails:** animate only `transform`/`opacity`; lazy-mount heavy set-pieces; pause off-screen animations; cap particle effects. Target 60fps; never sacrifice scroll smoothness for an effect.

---

# 7. COMPONENT ARCHITECTURE (no code — responsibilities only)

### Top-level
- **`App / PageShell`** — owns global theme (dark/light ground per section), scroll context/progress, reduced-motion context, and the active-lens state.
- **`ProgressRail`** — the persistent left "data vein"; reflects scroll progress and active stage; click-to-jump anchors.
- **`LensSwitcher`** — floating control for Plain/CS/Life-Sci/Business; broadcasts active lens to all `AnalogyCallout`s.
- **`SectionNav`** (minimal) — optional top-right anchor menu; hidden on hero, condenses on scroll.

### Section containers (one per chapter)
- **`HeroSection`**, **`Section01World`**, **`Section02Transformation`**, **`Section03SAS`**, **`Section04Validation`**, **`Section05Submission`**, **`SiteFooter`** — each composes the shared primitives below into its unique layout; owns its own scroll set-pieces.
- **`ChapterOpener`** — reusable: ghost numeral + stage hue + title + one-line promise + ground-flip.
- **`TransitionBridge`** — reusable: morphing-data-point + handoff pull-quote between chapters.

### Reusable content primitives
- **`Prose`** — renders the literal source copy with correct measure/rhythm; never mutates text.
- **`SectionHeading` / `SubHeading` / `ConceptHeading`** — typographic hierarchy.
- **`DefinitionTable`** — the §3.6 table-as-definition-rows component (responsive stack); used for all Sections 1–2 reference tables and Section 4 method tables.
- **`Callout`** with variants: `AnalogyCallout` (lens-aware), `DefinitionCallout`, `SafetyCallout`, `PullQuote`.
- **`ConceptCard` / `ToolCard` / `PillarCard` / `StakeholderCard`** — the §3.7 card archetypes.
- **`CodeBlock`** — premium mono rendering with token coloring, line numbers, window chrome; preserves exact source SAS.
- **`CodeDiptych`** — Without/With (red/green) two-pane comparison for GPP and validation examples.
- **`FramedImage`** — the §3.5 standardized container + caption + stage micro-label for supplied images.
- **`SDLCMirror`** — the slim recurring SDLC-parallel band.
- **`StepList`** — numbered, scroll-revealed (the 5 validation steps, the SDTM/ADaM build steps).

### Illustration components (Sections 3–5; presentational + scroll-driven)
- **`IllustrationStage`** — wrapper handling reveal/line-draw, reduced-motion fallback, lazy mount, and caption.
- Section 3: `LegoFactory`, `ProcToolkit` (+ `ToolCardFlip`), `RecipePipeline`, `MacroMerge`, `GppDiptych`.
- Section 4: `SecondPilot`, `TwoAccountants`, `RiskMatrix` (interactive grid), `QualityPillars`, `AuditTrailTrace`.
- Section 5: `ExplodedBriefcase`, `DefineXmlMap`, `UniversalRuler`, `SecurityScanner`, `ApprovalTimeline`, `LoopClose`.
- **`PinnedSequence`** — generic scroll-pinning controller wrapping the CDISC conveyor, risk matrix, and timeline.
- **`DataPoint`** — the morphing protagonist token (shared across transitions and illustrations); single source of truth for its current "state" shape.

### Utility / behavior
- **`ScrollProgressProvider`**, **`InViewReveal`**, **`useReducedMotion`**, **`ThemeGroundProvider`**, **`LensProvider`** — cross-cutting behavior hooks/providers. Keep all motion logic in these so presentational components stay declarative.

**Responsibility principle:** content components know nothing about animation; illustration/set-piece components know nothing about copy; providers own all global state. This separation lets the implementer build/test illustrations and content independently.

---

# 8. FOLDER STRUCTURE (recommended production architecture)

```
src/
  app/                      # routing/entry (single-page experience)
    layout
    page                    # composes the section sequence
  components/
    shell/                  # PageShell, ProgressRail, LensSwitcher, SectionNav
    sections/               # HeroSection, Section01World ... Section05Submission, SiteFooter
    layout/                 # ChapterOpener, TransitionBridge, SDLCMirror, PinnedSequence
    content/                # Prose, headings, DefinitionTable, StepList
    callouts/               # Callout + Analogy/Definition/Safety/PullQuote variants
    cards/                  # ConceptCard, ToolCard, PillarCard, StakeholderCard
    code/                   # CodeBlock, CodeDiptych
    media/                  # FramedImage
    illustrations/
      shared/               # IllustrationStage, DataPoint, primitives
      section03/            # LegoFactory, ProcToolkit, RecipePipeline, MacroMerge, GppDiptych
      section04/            # SecondPilot, TwoAccountants, RiskMatrix, QualityPillars, AuditTrailTrace
      section05/            # ExplodedBriefcase, DefineXmlMap, UniversalRuler, SecurityScanner, ApprovalTimeline, LoopClose
  content/                  # source copy as structured data (verbatim), per section
    section01.*             # text blocks + image refs + table data (unmodified wording)
    section02.* ... section05.*
    resources.*             # footer links grouped by intent
    lenses.*                # the four-audience analogy strings, keyed by concept
  providers/                # ScrollProgressProvider, ThemeGroundProvider, LensProvider
  hooks/                    # useReducedMotion, useInView, useScrollProgress
  styles/
    tokens/                 # color (stage hues, semantics), type scale, spacing(8px), radii, motion easings/durations
    base                    # resets, ground themes (dark/light)
  assets/
    images/supplied/        # the 18 Sections 1–2 images (optimized)
    illustrations/          # exported illustration assets if not inline
    fonts/                  # display, body, mono
  lib/                      # motion config, formatting helpers
docs/
  MASTER_BLUEPRINT.md       # this document
  CONTENT_SOURCES/          # original docx/pdf for reference (read-only)
```

**Principles:** content is **data-first and verbatim** (so copy can never be accidentally rewritten and lenses/illustrations attach by concept key); design tokens are centralized (one place to tune the whole system); illustrations are namespaced per section but share a `shared/` core; behavior lives in providers/hooks, away from presentation.

---

# 9. CRITICAL DESIGN REVIEW

### Sections that may feel too dense (and the fix)
- **Section 1 — Protocol & blueprint stack.** The Protocol table (7 rows) + CRF + CDASH + EDC + CDMS is a lot of machinery back-to-back. *Fix:* break into three grouped zones ("World / Blueprints / One Data Point") with breathers; render tables as definition-rows; let the Mrs. Johnson trace be the emotional reward that earns the density.
- **Section 2 — The standards stack.** CDISC + CDASH + SDTM (domains, roles) + ADaM (four datasets + many variables) + Controlled Terminology + TFLs is the densest stretch in the whole site. *Fix:* the pinned conveyor carries the macro structure so individual drill-downs feel like optional depth, not a wall; the ADaM variable list becomes scannable definition-rows with mono term emphasis.
- **Section 3 — Code volume.** Four PROC syntaxes + structure + four GPP code pairs = heavy code density. *Fix:* isolate every code block in its own breathing zone; use the toolkit-grid so PROCs are explored on demand; GPP as visual diptychs reframes code as comparison, not reading.
- **Section 4 — Standards + matrix.** The risk matrix tables + three regulatory standards can read as compliance soup. *Fix:* make the matrix interactive (exploration, not a static grid); standards become three tactile pillars with the source's own analogies doing the teaching.
- **Section 5 — Acronym load.** eCTD, CSR, SDTM, ADaM, TFLs, XPT, cSDRG/ADRG, Define-XML all arrive together. *Fix:* the exploded briefcase spatializes them so each acronym has a *place* before it has a definition.

### Opportunities for visual storytelling
- The **single-data-point spine** (Mrs. Johnson's 128/82 → SDTM → ADaM → table → submission) is the strongest untapped narrative device; thread it everywhere.
- The source is rich with **ready-made analogies** (LEGO factory, recipe book, second pilot, two accountants, standard briefcase, airport scanner, universal ruler, TurboTax, black box). These are gifts — each becomes an illustration, ensuring concept and visual always agree.

### Opportunities for diagrams
- CDISC pipeline conveyor; SDTM→ADaM→TFL flow; the recipe-structure pipeline; the risk 3×3 matrix; traceability thread (raw→SDTM→ADaM→table); exploded eCTD; Define-XML annotation map; submission→approval timeline. (All specified in §5.)

### Opportunities for narrative pacing
- Use the **existing handoff sentences** as chapter bridges (already in the source — do not write new ones).
- Alternate dark/light grounds and density/calm per §3.10 so the long page has a heartbeat.
- The five **morphing-data-point** transitions give the reader a felt sense of forward motion.

### Opportunities for premium presentation
- Reframe all tables as designed definition systems (biggest single upgrade over a "docs" look).
- Standardize the 18 supplied images into one framed family.
- Treat code as a designed artifact (mono, chrome, token color, diptychs).
- Oversized ghost numerals + disciplined whitespace = instant editorial credibility.
- The **lens system** delivers multi-audience value without a single generic glossary section — directly answering the brief's "what to avoid" list.

---

# 10. IMPLEMENTATION HANDOFF (for Claude Sonnet)

> This is your build brief. Follow these rules; where this conflicts with a generic instinct, this document wins. **Do not rewrite the source copy.** Pull literal text from the supplied Word doc (Sections 1–2) and PDF (Sections 3–5) into the `content/` data files verbatim.

### Design principles
1. **One story, one data point.** Everything serves the "captured → standardized → programmed → validated → submitted" journey. The glowing data point is the protagonist and must appear at the hero, every transition, and the finale.
2. **Premium = restraint.** Fewer elements, more space, slower motion, single accent. When unsure, remove.
3. **Color is information.** Use the stage hues and semantic colors meaningfully; never decoratively.
4. **Teach in context.** Jargon is introduced inline via mono styling + definition callouts + lens analogies — never via a separate glossary.
5. **Serve four audiences with one spine + a lens, not four paths.**
6. **Trustworthy and warm.** Pharma-grade precision, newcomer-grade approachability.

### Visual rules
- Dark "lab" ground for openers/transitions/breathers; light "paper" ground for dense reading/tables. Alternate per §3.10.
- Single primary accent (clinical cyan-teal) = the data point/links/active state; use sparingly.
- Stage hues (teal/indigo/violet/amber/green) only on numerals, rail segments, opener glows.
- Semantic colors always paired with icon/label; WCAG AA in both grounds.
- 8px spacing grid; body 18–20px at 1.6–1.7 line-height; measure ≤72ch.
- Oversized ghost section numerals (01–05). Two-typeface system + premium mono for all technical tokens and code.

### Layout rules
- 12-column grid; central reading column (3–10) for prose; full-bleed (1–12) for illustrations/transitions.
- **No two consecutive viewports share the same layout weight.** Vary text-left/visual-right alternation.
- Each chapter uses its assigned dominant mechanic (§4): Hero=cold open, S1=macro→micro funnel, S2=pinned conveyor, S3=workshop grid, S4=checklist+matrix+pillars, S5=briefcase+map+timeline.
- Tables → `DefinitionTable` (definition-rows), never raw HTML tables; stack to key-value on mobile.
- Code → isolated breathing zones; GPP/validation → `CodeDiptych` (red/green).
- Persistent `ProgressRail` (left, desktop) + `LensSwitcher` (floating). `SectionNav` minimal, hidden on hero.

### Illustration rules
- One coherent "luminous technical schematic" style across all custom art; the data point unifies them.
- Build exactly the illustrations in §5, each tied to the source's own analogy so concept and image always agree.
- Supplied Sections 1–2 images → `FramedImage` (uniform container, caption, optional unifying tint).
- Every illustration has a static, fully-legible reduced-motion fallback.
- Illustrations are presentational; they carry no copy logic.

### Animation rules
- Calm, physical, purposeful. Custom ease-out entrances; 300–600ms UI, 600–1200ms set-pieces.
- Native scroll only — never hijack. Scroll *drives* pinned set-pieces (conveyor, matrix, timeline) via bounded progress; reader can always scroll free.
- Animate only `transform`/`opacity`; lazy-mount and pause off-screen set-pieces; target 60fps.
- Reveals: fade+rise (≤16px) for content; line-draw for schematics; morphing data point for transitions.
- Hover: ≤200ms rise + accent brighten; provide tap equivalents on touch.
- **`prefers-reduced-motion` is mandatory:** reveals → fades; pinned/scrubbed sequences → static readable states.

### Content handling rules
- **Verbatim copy.** Do not edit, paraphrase, summarize, or reorder the source sentences. Section 5's heading is "Regulatory Submission" (PDF heading glyphs were font-obscured; the body text confirms eCTD/Define-XML/submission).
- Store copy as structured data in `content/`, keyed by concept, so lenses and illustrations attach without touching wording.
- Preserve exact SAS code statements; styling/chrome is additive only.
- Use the source's **existing handoff sentences** as the chapter bridges; do not invent transitions.
- The four-audience **lens analogies** (from the Target Audience doc — e.g., "like building an API for drug approval," "translating medical stories into regulatory language") live in `content/lenses.*` and render in `AnalogyCallout`s; expand tastefully in that spirit but keep core source copy untouched.
- Footer resources come from the supplied reference list, grouped by intent — presented as link cards, never a raw list, and never a generic glossary.

### Definition of done (experience-level)
- The reader can follow one data point from patient to approval without losing the thread.
- All four audiences find an entry point within the first viewport of each chapter via the lens.
- No section reads like documentation: every dense table/code block is reframed per these rules.
- The page breathes (density/calm alternation), performs at 60fps, and is fully usable with reduced motion and at AA contrast.
- Mobile: single-column, stacked tables, tap-reveal illustrations, rail collapses to a slim progress indicator.

---

*End of master blueprint. Hand this document, plus the verbatim source copy and the 18 supplied images, to the implementing model.*
