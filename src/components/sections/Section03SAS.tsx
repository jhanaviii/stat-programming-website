import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChapterOpener } from '../layout/ChapterOpener'
import { BreatherBand } from '../layout/BreatherBand'
import { SDLCMirror } from '../layout/SDLCMirror'
import { CodeDiptych } from '../code/CodeDiptych'
import { ConceptCard } from '../cards/ConceptCard'
import { LegoFactoryIllustration, FourToolsIllustration, RecipePipelineIllustration, GPPPrinciplesIllustration } from '../illustrations/section03/SASIllustrations'
import { useInView } from '../../hooks/useInView'
import { section03 } from '../../content/section03'

function SectionBlock({ children, light }: { children: React.ReactNode; light?: boolean }) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.08 })
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} className={`px-8 lg:px-24 py-16 ${light ? 'ground-light' : ''}`}>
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

// Recipe pipeline steps
function RecipePipeline() {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.15 })
  const s = section03

  return (
    <div ref={ref} className="mt-10">
      <p className="text-xs font-mono text-white/30 uppercase tracking-widest mb-6">Code Structure Recipe</p>
      <div className="space-y-0">
        {s.codeStructure.steps.map((step, i) => (
          <motion.div
            key={step.name}
            className="flex gap-5 pb-8 last:pb-0"
            initial={{ opacity: 0, x: -12 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -12 }}
            transition={{ delay: i * 0.12, duration: 0.5 }}
          >
            {/* Number + line */}
            <div className="flex flex-col items-center flex-shrink-0">
              <div className="w-9 h-9 rounded-xl bg-stage-program/20 border border-stage-program/30 flex items-center justify-center">
                <span className="font-mono text-sm font-bold text-stage-program">{i + 1}</span>
              </div>
              {i < 3 && <div className="w-px flex-1 mt-2 bg-stage-program/15 min-h-[1.5rem]" />}
            </div>
            {/* Content */}
            <div className="pb-2">
              <div className="flex items-baseline gap-2 mb-1">
                <span className="font-display font-semibold text-white">{step.name}</span>
                <span className="text-xs font-mono text-stage-program/60 italic">— {step.analogy}</span>
              </div>
              <p className="text-sm text-white/55 leading-relaxed">{step.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export function Section03SAS() {
  const s = section03

  return (
    <section id="section-03">
      <div className="bg-lab">
        <ChapterOpener num={s.chapterNum} stage={s.stage} title={s.title} promise={s.promise} />
        <SDLCMirror />
      </div>

      {/* Why SAS — dark */}
      <SectionBlock>
        <H2>{s.whySAS.heading}</H2>
        <Body>{s.whySAS.intro}</Body>
        <LegoFactoryIllustration />
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {s.whySAS.reasons.map((r, i) => (
            <ConceptCard
              key={r.id}
              icon={r.icon}
              title={r.label}
              description={r.description}
              accent="#8b5cf6"
              delay={i * 0.08}
            />
          ))}
        </div>
      </SectionBlock>

      <BreatherBand quote="While SAS contains thousands of specialized commands, most clinical programming tasks are handled by a small, elite group of powerful tools." />

      {/* The 4 PROCs — light */}
      <div className="ground-light">
        <div className="px-8 lg:px-24 py-16">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display font-bold text-2xl lg:text-3xl mb-3 text-stone-900" style={{ letterSpacing: '-0.02em' }}>
              {s.procs.heading}
            </h2>
            <p className="text-base text-stone-600 mb-6">{s.procs.intro}</p>
            <FourToolsIllustration />
            <div className="space-y-4 mt-6">
              {s.procs.list.map(proc => (
                <div key={proc.name} className="rounded-2xl border border-stone-200 bg-white overflow-hidden cursor-pointer">
                  <ProcToolCardLight proc={proc} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Code structure — dark */}
      <SectionBlock>
        <H2>{s.codeStructure.heading}</H2>
        <Body>{s.codeStructure.intro}</Body>
        <Body>{s.codeStructure.body}</Body>
        <RecipePipeline />
        <RecipePipelineIllustration />

        <h3 className="font-display font-semibold text-xl text-white mt-12 mb-6">Documentation Requirements</h3>
        <div className="space-y-0">
          {s.codeStructure.docRequirements.map((doc) => (
            <div key={doc.item} className="flex gap-4 py-4 border-b border-white/[0.06] last:border-0">
              <div className="flex-shrink-0 w-36">
                <code className="mono-token text-xs">{doc.item}</code>
              </div>
              <div className="flex-1">
                <span className="text-xs font-mono text-stage-program/60 italic block mb-1">{doc.analogy}</span>
                <p className="text-sm text-white/55 leading-relaxed">{doc.description}</p>
              </div>
            </div>
          ))}
        </div>
      </SectionBlock>

      {/* Macros — light */}
      <div className="ground-light">
        <SectionBlock light>
          <H2 light>{s.macros.heading}</H2>
          <Body light>{s.macros.intro}</Body>
          <Body light>{s.macros.whatAreMacros}</Body>
          <Body light>{s.macros.benefits}</Body>

          <h3 className="font-display font-semibold text-xl text-stone-900 mt-10 mb-4">Traditional vs. Macro Method</h3>
          <p className="text-sm text-stone-600 mb-6">{s.macros.comparison.traditional.description}</p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="rounded-xl overflow-hidden border border-red-200 bg-white">
              <div className="flex items-center gap-2 px-4 py-2.5 border-b border-red-100 bg-red-50/50">
                <div className="w-2 h-2 rounded-full bg-red-400" />
                <span className="text-xs font-mono text-red-600/80 uppercase tracking-wide">{s.macros.comparison.traditional.label}</span>
              </div>
              <pre className="p-4 text-xs font-mono text-stone-600 leading-relaxed overflow-x-auto whitespace-pre">{s.macros.comparison.traditional.code}</pre>
            </div>
            <div className="rounded-xl overflow-hidden border border-green-200 bg-white">
              <div className="flex items-center gap-2 px-4 py-2.5 border-b border-green-100 bg-green-50/50">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-xs font-mono text-green-700/80 uppercase tracking-wide">{s.macros.comparison.macro.label}</span>
              </div>
              <pre className="p-4 text-xs font-mono text-stone-600 leading-relaxed overflow-x-auto whitespace-pre">{s.macros.comparison.macro.code}</pre>
            </div>
          </div>
        </SectionBlock>
      </div>

      <BreatherBand quote="GPP ensures every line of code can be traced, validated, and understood by others." />

      {/* GPP — dark */}
      <SectionBlock>
        <H2>{s.gpp.heading}</H2>
        <Body>{s.gpp.intro}</Body>
        <Body>{s.gpp.whyMatters}</Body>
        <GPPPrinciplesIllustration />

        <div className="mt-10 space-y-12">
          {s.gpp.principles.map(p => (
            <CodeDiptych
              key={p.id}
              principle={p.name}
              subtitle={p.subtitle}
              description={p.description}
              withoutCode={p.without}
              withCode={p.with}
            />
          ))}
        </div>
      </SectionBlock>
    </section>
  )
}

// Light version of proc card for light background
function ProcToolCardLight({ proc }: { proc: typeof section03.procs.list[0] }) {
  const [open, setOpen] = useState(false)
  return (
    <div onClick={() => setOpen(o => !o)} className="cursor-pointer">
      <div className="flex items-start justify-between p-5 hover:bg-stone-50 transition-colors">
        <div>
          <code className="font-mono font-bold text-violet-700 text-xl block mb-1">{proc.name}</code>
          <p className="text-sm text-stone-500 leading-snug">{proc.analogy}</p>
        </div>
        <motion.span className="text-stone-400 ml-4 mt-1 font-mono flex-shrink-0" animate={{ rotate: open ? 45 : 0 }} transition={{ duration: 0.2 }}>+</motion.span>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
            <div className="px-5 pb-5 border-t border-stone-100 pt-4">
              <p className="text-sm text-stone-600 mb-3">{proc.description}</p>
              <p className="text-xs font-mono text-amber-700 mb-4">{proc.example}</p>
              <p className="text-xs text-stone-400 mb-4">Used for: {proc.usedFor}</p>
              <pre className="text-xs font-mono bg-stone-900 text-white/80 rounded-xl p-4 overflow-x-auto border border-stone-700 leading-relaxed whitespace-pre">{proc.code}</pre>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
