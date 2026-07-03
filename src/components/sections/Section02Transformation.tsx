import { motion, useScroll, useTransform } from 'framer-motion'
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { useRef } from 'react'
import { ChapterOpener } from '../layout/ChapterOpener'
import { BreatherBand } from '../layout/BreatherBand'
import { SDLCMirror } from '../layout/SDLCMirror'
import { DefinitionTable } from '../content/DefinitionTable'
import { AnalogyCallout } from '../callouts/Callout'
import { ConceptCard } from '../cards/ConceptCard'
import { FramedImage } from '../media/FramedImage'
import { useInView } from '../../hooks/useInView'
import { section02 } from '../../content/section02'
import { lensAnalogies } from '../../content/lenses'

function SectionBlock({ children, light }: { children: React.ReactNode; light?: boolean }) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.08 })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`px-8 lg:px-24 py-16 ${light ? 'ground-light' : ''}`}
    >
      <div className="max-w-3xl mx-auto">{children}</div>
    </motion.div>
  )
}

function H2({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return <h2 className={`font-display font-bold text-2xl lg:text-3xl mb-6 ${light ? 'text-stone-900' : 'text-white'}`} style={{ letterSpacing: '-0.02em' }}>{children}</h2>
}
function Body({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`text-base lg:text-lg leading-reading mb-5 last:mb-0 ${light ? 'text-stone-700' : 'text-white/65'}`}>{children}</p>
}

// CDISC Conveyor Belt — the pinned pipeline
function CDISCConveyor() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start end', 'end start'] })

  const stages = [
    { name: 'CDASH', label: 'Raw Collection', desc: 'Sites enter data uniformly', color: '#22d3c8', icon: '◎' },
    { name: 'SDTM', label: 'Structured Domains', desc: 'Data organized by topic', color: '#6366f1', icon: '⬡' },
    { name: 'ADaM', label: 'Analysis-Ready', desc: 'Derived variables + flags', color: '#8b5cf6', icon: '⟨⟩' },
    { name: 'TFLs', label: 'Evidence Package', desc: 'Tables, Figures, Listings', color: '#10b981', icon: '▲' },
  ]

  return (
    <div ref={containerRef} className="relative px-8 lg:px-24 py-20 bg-lab overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <p className="font-mono text-xs text-white/30 uppercase tracking-widest mb-12 text-center">
          The CDISC Transformation Pipeline
        </p>

        {/* Pipeline rail */}
        <div className="relative flex items-start justify-between gap-4">
          {/* Connecting line */}
          <div className="absolute top-6 left-8 right-8 h-px bg-white/10 z-0" />
          <motion.div
            className="absolute top-6 left-8 h-px bg-gradient-to-r from-stage-capture to-stage-submit z-0"
            style={{ width: useTransform(scrollYProgress, [0.2, 0.85], ['0%', 'calc(100% - 4rem)']) }}
          />

          {stages.map((stage, i) => (
            <motion.div key={stage.name} className="relative z-10 flex flex-col items-center text-center flex-1 min-w-0">
              <motion.div
                className="w-12 h-12 rounded-full border-2 flex items-center justify-center font-mono text-lg mb-4 transition-all duration-500"
                style={{
                  borderColor: stage.color,
                  backgroundColor: `${stage.color}20`,
                  color: stage.color,
                  boxShadow: `0 0 16px ${stage.color}30`,
                }}
                whileInView={{ scale: [0.8, 1.1, 1] }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
              >
                {stage.icon}
              </motion.div>
              <span className="font-mono font-bold text-base mb-1" style={{ color: stage.color }}>{stage.name}</span>
              <span className="text-xs font-medium text-white/60 mb-1">{stage.label}</span>
              <span className="text-xs text-white/35 leading-tight">{stage.desc}</span>
            </motion.div>
          ))}
        </div>

        {/* Data point token traveling */}
        <div className="relative mt-8 h-8 overflow-hidden">
          <motion.div
            className="absolute top-1 w-5 h-5 rounded-full bg-signal flex items-center justify-center"
            style={{
              left: useTransform(scrollYProgress, [0.2, 0.85], ['0%', '95%']),
              boxShadow: '0 0 12px rgba(34,211,200,0.8)',
            }}
          />
        </div>
      </div>
    </div>
  )
}

// ADaM dataset cards
function ADAMCard({ dataset }: { dataset: typeof section02.adam.datasets[0] }) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.2 })
  return (
    <motion.div
      ref={ref}
      className="p-6 rounded-2xl card-surface-dark border transition-all"
      initial={{ opacity: 0, y: 12 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -2, borderColor: 'rgba(139,92,246,0.4)' }}
    >
      <div className="flex items-baseline gap-3 mb-3">
        <code className="font-mono font-bold text-stage-program text-lg">{dataset.name}</code>
        <span className="text-xs text-white/35">{dataset.fullName}</span>
      </div>
      <p className="text-sm text-white/60 leading-relaxed mb-4">{dataset.description}</p>
      <div className="flex flex-wrap gap-1.5">
        {dataset.keyVars.map(v => (
          <code key={v} className="mono-token text-xs" style={{ color: '#8b5cf6', backgroundColor: 'rgba(139,92,246,0.1)', borderColor: 'rgba(139,92,246,0.25)' }}>{v}</code>
        ))}
      </div>
    </motion.div>
  )
}

export function Section02Transformation() {
  const s = section02
  const cdiscAnalogy = lensAnalogies.find(a => a.concept === 'cdisc-standards')!
  const sdtmAdamAnalogy = lensAnalogies.find(a => a.concept === 'sdtm-adam')!

  return (
    <section id="section-02">
      <div className="bg-lab">
        <ChapterOpener num={s.chapterNum} stage={s.stage} title={s.title} promise={s.promise} />
        <SDLCMirror />
      </div>

      {/* Why CDISC */}
      <SectionBlock>
        <H2>{s.whyCDISC.heading}</H2>
        <Body>{s.whyCDISC.intro}</Body>
        <Body>{s.whyCDISC.body}</Body>
        <AnalogyCallout analogies={cdiscAnalogy} />
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {s.whyCDISC.benefits.map((b, i) => (
            <ConceptCard key={b.label} title={b.label} description={b.desc} delay={i * 0.07} />
          ))}
        </div>
      </SectionBlock>

      {/* CDISC Conveyor — the set-piece */}
      <CDISCConveyor />

      {/* Standards ecosystem — light */}
      <div className="ground-light">
        <SectionBlock light>
          <H2 light>{s.ecosystem.heading}</H2>
          <Body light>{s.ecosystem.intro}</Body>
          <FramedImage src="/images/image7.png" alt="CDISC Standards Ecosystem overview" caption="The CDISC Standards Ecosystem — CDASH → SDTM → ADaM → Define-XML" stageLabel="Stage 02 · CDISC" className="my-6" />
          <div className="mt-6 rounded-2xl overflow-hidden border border-stone-200">
            <DefinitionTable
              light
              columns={[
                { key: 'standard', label: 'Standard', mono: true },
                { key: 'purpose', label: 'Purpose' },
                { key: 'yourRole', label: 'Your Role' },
              ]}
              rows={s.ecosystem.standards}
            />
          </div>
        </SectionBlock>
      </div>

      {/* Controlled Terminology */}
      <SectionBlock>
        <H2>{s.controlledTerminology.heading}</H2>
        <Body>{s.controlledTerminology.intro}</Body>
        <div className="mt-6 rounded-2xl overflow-hidden border border-white/[0.06]">
          <DefinitionTable
            columns={[
              { key: 'terminology', label: 'Terminology', mono: true },
              { key: 'whatItCodes', label: 'What It Codes' },
              { key: 'whyYouCare', label: 'Why You Care' },
            ]}
            rows={s.controlledTerminology.table}
          />
        </div>
        <p className="mt-4 text-sm text-white/40 italic">{s.controlledTerminology.footer}</p>
      </SectionBlock>

      <BreatherBand quote="Think of it as sorting messy raw data into standardized, labelled boxes that regulators can easily review." />

      {/* SDTM */}
      <div className="ground-light">
        <SectionBlock light>
          <H2 light>{s.sdtm.heading}</H2>
          <Body light>{s.sdtm.intro}</Body>
          <Body light>{s.sdtm.igNote}</Body>
          <Body light>{s.sdtm.body}</Body>

          <h3 className="font-display font-semibold text-xl text-stone-900 mt-8 mb-4">{s.sdtm.domains.heading}</h3>
          <Body light>{s.sdtm.domains.intro}</Body>
          <FramedImage src="/images/image8.png" alt="SDTM domains separating data logically" caption="SDTM separates data into logical domains — DM, AE, LB, VS, EX and more" stageLabel="Stage 02 · SDTM Domains" className="my-4" />
          <div className="mt-4 rounded-2xl overflow-hidden border border-stone-200">
            <DefinitionTable
              light
              columns={[
                { key: 'domain', label: 'Domain', mono: true },
                { key: 'name', label: 'Name' },
                { key: 'description', label: 'Description' },
              ]}
              rows={s.sdtm.domains.list}
            />
          </div>

          <FramedImage src="/images/image9.png" alt="SDTM DM domain example dataset" caption="Example SDTM DM (Demographics) domain — one row per subject" stageLabel="Stage 02 · DM Domain" className="my-6" />

          <h3 className="font-display font-semibold text-xl text-stone-900 mt-10 mb-4">{s.sdtm.variableRoles.heading}</h3>
          <Body light>{s.sdtm.variableRoles.intro}</Body>
          <FramedImage src="/images/image10.png" alt="SDTM variable roles — Identifier, Topic, Timing, Qualifier" caption="Every SDTM variable has a defined role — its function in the dataset" stageLabel="Stage 02 · Variable Roles" className="my-4" />
          <div className="mt-4 rounded-2xl overflow-hidden border border-stone-200">
            <DefinitionTable
              light
              columns={[
                { key: 'role', label: 'Role' },
                { key: 'description', label: 'Description' },
                { key: 'examples', label: 'Examples' },
              ]}
              rows={s.sdtm.variableRoles.roles.map(r => ({ ...r, examples: r.examples.join(', ') }))}
            />
          </div>
          <FramedImage src="/images/image11.png" alt="SDTM pattern — once internalized every domain becomes readable" caption="Once you internalize this pattern, every domain becomes readable — they all follow the same logic" stageLabel="Stage 02 · SDTM Pattern" className="mt-6" />
        </SectionBlock>
      </div>

      {/* ADaM */}
      <SectionBlock>
        <H2>{s.adam.heading}</H2>
        <Body>{s.adam.intro}</Body>
        <Body>{s.adam.body}</Body>
        <AnalogyCallout analogies={sdtmAdamAnalogy} />

        <h3 className="font-display font-semibold text-xl text-white mt-10 mb-4">{s.adam.datasets[0].name && 'Key ADaM Datasets'}</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {s.adam.datasets.map((ds) => (
            <ADAMCard key={ds.name} dataset={ds} />
          ))}
        </div>

        <h3 className="font-display font-semibold text-xl text-white mt-10 mb-4">Key ADaM Variables</h3>
        <div className="space-y-3">
          {s.adam.variables.groups.map(g => (
            <div key={g.group} className="flex gap-4 py-3 border-b border-white/[0.06] last:border-0">
              <div className="w-36 flex-shrink-0 text-sm font-medium text-white/60">{g.group}</div>
              <div className="flex-1">
                <div className="flex flex-wrap gap-1.5 mb-1">
                  {g.vars.map(v => <code key={v} className="mono-token text-xs">{v}</code>)}
                </div>
                <p className="text-xs text-white/35">{g.note}</p>
              </div>
            </div>
          ))}
        </div>
      </SectionBlock>

      {/* TFLs — light */}
      <div className="ground-light">
        <SectionBlock light>
          <H2 light>{s.tfls.heading}</H2>
          <Body light>{s.tfls.intro}</Body>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {s.tfls.types.map((t, i) => (
              <ConceptCard
                key={t.type}
                icon={t.icon}
                title={t.type}
                description={t.description}
                accent="#6366f1"
                light
                delay={i * 0.1}
              />
            ))}
          </div>

          <h3 className="font-display font-semibold text-xl text-stone-900 mt-10 mb-4">{s.tfls.mockShells.heading}</h3>
          <Body light>{s.tfls.mockShells.body}</Body>
          <Body light>{s.tfls.mockShells.yourJob}</Body>

          <h3 className="font-display font-semibold text-xl text-stone-900 mt-10 mb-4">The TFL Workflow</h3>
          <ol className="space-y-3 mt-4">
            {s.tfls.workflow.map((step, i) => (
              <li key={i} className="flex gap-3 text-sm text-stone-700">
                <span className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">{i + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        </SectionBlock>
      </div>
    </section>
  )
}
