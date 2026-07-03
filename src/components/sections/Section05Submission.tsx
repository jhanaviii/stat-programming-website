import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChapterOpener } from '../layout/ChapterOpener'
import { BreatherBand } from '../layout/BreatherBand'
import { SDLCMirror } from '../layout/SDLCMirror'
import { useInView } from '../../hooks/useInView'
import { section05 } from '../../content/section05'
import { ECTDModulesIllustration, DefineXMLIllustration, SubmissionFlowIllustration } from '../illustrations/section05/SubmissionIllustrations'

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

// Exploded Briefcase — eCTD diagram
function ExplodedBriefcase() {
  const [activeItem, setActiveItem] = useState<string | null>(null)
  const s = section05
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.15 })

  return (
    <div ref={ref} className="mt-8">
      <p className="text-xs font-mono text-white/30 uppercase tracking-widest mb-6">The eCTD Package — click any compartment</p>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        {s.ectd.contents.map((item, i) => {
          const isActive = activeItem === item.id
          return (
            <motion.button
              key={item.id}
              className="p-5 rounded-2xl border text-left cursor-pointer transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-signal"
              style={{
                borderColor: isActive ? 'rgba(16,185,129,0.6)' : 'rgba(255,255,255,0.06)',
                backgroundColor: isActive ? 'rgba(16,185,129,0.08)' : '#131824',
              }}
              onClick={() => setActiveItem(isActive ? null : item.id)}
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ y: -2 }}
              aria-expanded={isActive}
              aria-label={`${item.label}: ${item.name}`}
            >
              <div className="text-2xl mb-3">{item.icon}</div>
              <code className="font-mono text-sm font-bold text-stage-submit block mb-1">{item.label}</code>
              <p className="text-xs font-medium text-white/60 mb-2">{item.name}</p>
              <AnimatePresence>
                {isActive && (
                  <motion.p
                    className="text-xs text-white/50 leading-relaxed mt-2"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    {item.description}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}

// Define-XML components
function DefineXMLPanel() {
  const s = section05
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.15 })
  return (
    <div ref={ref}>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
        {s.defineXML.components.map((comp, i) => (
          <motion.div
            key={comp.name}
            className="p-5 rounded-2xl card-surface-dark border"
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            whileHover={{ y: -2, borderColor: 'rgba(16,185,129,0.3)' }}
          >
            <h4 className="font-display font-semibold text-white mb-1">{comp.name}</h4>
            <p className="text-xs font-mono text-stage-submit/60 italic mb-3">{comp.subtitle}</p>
            <p className="text-sm text-white/55 leading-relaxed">{comp.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

// Airport Scanner toggle
function SecurityScanner() {
  const [mismatch, setMismatch] = useState(false)
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.2 })

  return (
    <motion.div
      ref={ref}
      className="mt-8 p-6 rounded-2xl border border-white/[0.06] bg-lab-card"
      initial={{ opacity: 0, y: 12 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="font-mono text-xs text-white/30 uppercase tracking-widest">Airport Security Scanner</p>
          <p className="text-sm text-white/40 mt-1">Define-XML vs. Dataset match check</p>
        </div>
        <button
          onClick={() => setMismatch(m => !m)}
          className="flex items-center gap-2 text-xs font-mono px-3 py-1.5 rounded-lg border transition-all"
          style={{
            borderColor: mismatch ? 'rgba(239,68,68,0.4)' : 'rgba(255,255,255,0.1)',
            color: mismatch ? '#ef4444' : 'rgba(255,255,255,0.4)',
          }}
        >
          {mismatch ? '⚠ Mismatch' : '✓ Match'}
          <span className="ml-1 opacity-60">toggle</span>
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
          <p className="text-xs font-mono text-white/30 mb-3">Define-XML declares</p>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-signal/20 flex items-center justify-center text-signal text-xs">💧</div>
            <code className="font-mono text-sm text-signal">DTYPE = WATER</code>
          </div>
        </div>
        <div className={`p-4 rounded-xl border transition-all ${mismatch ? 'bg-fail/5 border-fail/30' : 'bg-white/[0.03] border-white/[0.06]'}`}>
          <p className="text-xs font-mono text-white/30 mb-3">Dataset contains</p>
          <div className="flex items-center gap-2">
            <div className={`w-6 h-6 rounded flex items-center justify-center text-xs ${mismatch ? 'bg-fail/20 text-fail' : 'bg-signal/20 text-signal'}`}>
              {mismatch ? '🛢' : '💧'}
            </div>
            <code className={`font-mono text-sm ${mismatch ? 'text-fail' : 'text-signal'}`}>
              {mismatch ? 'DTYPE = OIL' : 'DTYPE = WATER'}
            </code>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mismatch && (
          <motion.div
            className="mt-4 p-3 rounded-xl bg-fail/10 border border-fail/30 flex items-center gap-3"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.25 }}
          >
            <span className="text-fail text-lg">🚨</span>
            <p className="text-sm text-fail/90 font-mono">ALARM: Metadata mismatch detected — submission cannot proceed</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

// Approval Timeline
function ApprovalTimeline() {
  const s = section05
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.15 })
  const [activeNode, setActiveNode] = useState<number | null>(null)

  return (
    <div ref={ref} className="mt-8">
      <p className="text-xs font-mono text-white/30 uppercase tracking-widest mb-8">Timeline: Submission → Approval</p>

      {/* Timeline */}
      <div className="relative">
        {/* Connecting line */}
        <div className="absolute top-5 left-5 right-5 h-px bg-white/10 hidden lg:block" />
        <motion.div
          className="absolute top-5 left-5 h-px bg-gradient-to-r from-stage-submit to-stage-submit/30 hidden lg:block"
          style={{ right: '5%', transformOrigin: 'left' }}
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        />

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {s.timeline.milestones.map((milestone, i) => {
            const isActive = activeNode === i
            return (
              <motion.button
                key={milestone.phase}
                className="relative text-left focus:outline-none focus:ring-2 focus:ring-signal rounded-2xl"
                onClick={() => setActiveNode(isActive ? null : i)}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
              >
                {/* Node */}
                <motion.div
                  className="w-10 h-10 rounded-full border-2 flex items-center justify-center font-mono text-sm mb-4 mx-0 lg:mx-auto transition-all duration-300"
                  style={{
                    borderColor: isActive ? '#10b981' : 'rgba(16,185,129,0.4)',
                    backgroundColor: isActive ? '#10b981' : 'rgba(16,185,129,0.1)',
                    color: isActive ? '#fff' : '#10b981',
                    boxShadow: isActive ? '0 0 16px rgba(16,185,129,0.4)' : 'none',
                  }}
                >
                  {i + 1}
                </motion.div>

                <div className="p-4 rounded-2xl border transition-all" style={{
                  borderColor: isActive ? 'rgba(16,185,129,0.3)' : 'rgba(255,255,255,0.06)',
                  backgroundColor: isActive ? 'rgba(16,185,129,0.06)' : '#131824',
                }}>
                  <p className="font-display font-semibold text-white text-sm mb-1">{milestone.phase}</p>
                  <p className="font-mono text-xs text-stage-submit/70 mb-2">{milestone.duration}</p>
                  <AnimatePresence>
                    {isActive && (
                      <motion.p
                        className="text-xs text-white/55 leading-relaxed"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        {milestone.description}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </motion.button>
            )
          })}
        </div>
      </div>

      {/* Your role */}
      <motion.div
        className="mt-8 p-5 rounded-2xl border border-stage-submit/20 bg-stage-submit/5"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
      >
        <p className="text-xs font-mono text-stage-submit/60 uppercase tracking-wider mb-2">Your role</p>
        <p className="text-sm text-white/65 leading-relaxed">{s.timeline.yourRole}</p>
      </motion.div>
    </div>
  )
}

// Loop closure — the finale
function LoopClosure() {
  const stages = [
    { label: 'Captured', icon: '◉', color: '#22d3c8' },
    { label: 'Standardized', icon: '⬡', color: '#6366f1' },
    { label: 'Programmed', icon: '⟨⟩', color: '#8b5cf6' },
    { label: 'Validated', icon: '✓', color: '#f59e0b' },
    { label: 'Submitted', icon: '▲', color: '#10b981' },
  ]
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.3 })

  return (
    <div ref={ref} className="py-24 px-8 text-center bg-lab" style={{ background: 'radial-gradient(ellipse 80% 50% at 50% 50%, rgba(16,185,129,0.06) 0%, #0a0d14 70%)' }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Journey recap icons */}
        <div className="flex items-center justify-center gap-3 mb-10 flex-wrap">
          {stages.map((stage, i) => (
            <motion.div
              key={stage.label}
              className="flex flex-col items-center gap-1"
              initial={{ opacity: 0, y: 8 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              transition={{ delay: i * 0.12 + 0.3, duration: 0.5 }}
            >
              <div
                className="w-10 h-10 rounded-full border-2 flex items-center justify-center font-mono text-sm"
                style={{ borderColor: stage.color, color: stage.color, backgroundColor: `${stage.color}15`, boxShadow: `0 0 12px ${stage.color}30` }}
              >
                {stage.icon}
              </div>
              <span className="text-xs font-mono" style={{ color: stage.color }}>{stage.label}</span>
            </motion.div>
          ))}
        </div>

        {/* Final data point */}
        <motion.div
          className="inline-flex items-center justify-center w-20 h-20 rounded-full border-2 border-stage-submit mb-8"
          style={{ backgroundColor: 'rgba(16,185,129,0.15)', boxShadow: '0 0 40px rgba(16,185,129,0.3)' }}
          animate={inView ? {
            boxShadow: ['0 0 40px rgba(16,185,129,0.3)', '0 0 80px rgba(16,185,129,0.5)', '0 0 40px rgba(16,185,129,0.3)'],
          } : {}}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <span className="font-mono text-3xl text-stage-submit">✓</span>
        </motion.div>

        <h2 className="font-display font-bold text-3xl lg:text-4xl text-white mb-4" style={{ letterSpacing: '-0.02em' }}>
          Approved.
        </h2>
        <p className="text-lg text-white/50 max-w-xl mx-auto leading-relaxed">
          Mrs. Johnson's 128/82 — one data point among millions — traveled from a clinic to a regulator's
          decision. Your work made that journey trustworthy.
        </p>
      </motion.div>
    </div>
  )
}

export function Section05Submission() {
  const s = section05

  return (
    <section id="section-05">
      <div className="bg-lab" style={{ background: 'radial-gradient(ellipse 60% 40% at 50% 30%, rgba(16,185,129,0.04) 0%, #0a0d14 70%)' }}>
        <ChapterOpener num={s.chapterNum} stage={s.stage} title={s.title} promise={s.promise} />
        <SDLCMirror />
      </div>

      {/* Intro */}
      <SectionBlock>
        <Body>{s.intro}</Body>
      </SectionBlock>

      {/* eCTD briefcase — dark */}
      <SectionBlock>
        <H2>{s.ectd.heading}</H2>
        <Body>{s.ectd.analogy}</Body>
        <Body>{s.ectd.body}</Body>
        <ECTDModulesIllustration />
        <ExplodedBriefcase />
      </SectionBlock>

      <BreatherBand quote="Define-XML tells reviewers what each piece is, how it was made, and where it came from." />

      {/* Define-XML — light */}
      <div className="ground-light">
        <SectionBlock light>
          <H2 light>{s.defineXML.heading}</H2>
          <p className="font-mono text-sm text-stone-500 italic mb-4">{s.defineXML.subtitle}</p>
          <Body light>{s.defineXML.intro}</Body>
          <DefineXMLPanel />
          <DefineXMLIllustration />

          <h3 className="font-display font-semibold text-xl text-stone-900 mt-10 mb-4">{s.defineXML.controlledTerminology.heading}</h3>
          <Body light>{s.defineXML.controlledTerminology.body}</Body>

          <h3 className="font-display font-semibold text-xl text-stone-900 mt-8 mb-2">{s.defineXML.tools.heading}</h3>
          <p className="text-sm text-stone-500 italic mb-3">{s.defineXML.tools.subtitle}</p>
          <Body light>{s.defineXML.tools.body}</Body>
        </SectionBlock>
      </div>

      {/* Validation / Scanner */}
      <SectionBlock>
        <H2>{s.validation.heading}</H2>
        <p className="font-mono text-sm text-stage-submit/60 italic mb-4">{s.validation.subtitle}</p>
        <Body>{s.validation.body}</Body>
        <SecurityScanner />
      </SectionBlock>

      {/* Submissions phases — light */}
      <div className="ground-light">
        <SectionBlock light>
          <H2 light>{s.submissions.heading}</H2>
          <div className="space-y-0 mt-4">
            {s.submissions.phases.map((phase, i) => (
              <div key={phase.name} className="flex gap-5 py-6 border-b border-stone-100 last:border-0">
                <div className="w-8 h-8 rounded-full bg-green-100 border border-green-200 flex items-center justify-center text-green-700 text-sm font-bold flex-shrink-0 mt-0.5">{i + 1}</div>
                <div>
                  <div className="flex items-baseline gap-2 mb-1">
                    <h4 className="font-display font-semibold text-stone-900">{phase.name}</h4>
                    <span className="text-xs font-mono text-stone-400 italic">— {phase.subtitle}</span>
                  </div>
                  <p className="text-sm text-stone-600 leading-relaxed">{phase.description}</p>
                </div>
              </div>
            ))}
          </div>
        </SectionBlock>
      </div>

      {/* Timeline — dark */}
      <SectionBlock>
        <H2>{s.timeline.heading}</H2>
        <Body>{s.timeline.intro}</Body>
        <SubmissionFlowIllustration />
        <ApprovalTimeline />
      </SectionBlock>

      {/* Loop closure — the finale */}
      <LoopClosure />
    </section>
  )
}
