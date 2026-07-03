import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChapterOpener } from '../layout/ChapterOpener'
import { BreatherBand } from '../layout/BreatherBand'
import { SDLCMirror } from '../layout/SDLCMirror'
import { StepList } from '../content/StepList'
import { SafetyCallout } from '../callouts/Callout'
import { useInView } from '../../hooks/useInView'
import { section04 } from '../../content/section04'
import { SecondPilotIllustration, ALCOAIllustration, AuditTrailIllustration } from '../illustrations/section04/ValidationIllustrations'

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

// Interactive 3x3 Risk Matrix
function RiskMatrix() {
  const [activeCell, setActiveCell] = useState<{ likelihood: string; impact: string } | null>(null)
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.2 })
  const s = section04

  const riskColors: Record<string, string> = {
    High: '#ef4444',
    Medium: '#f59e0b',
    Low: '#10b981',
  }

  const likelihoods = ['High', 'Medium', 'Low']
  const impacts = ['High', 'Medium', 'Low']

  function getLevel(likelihood: string, impact: string) {
    const cell = s.riskMatrix.matrix.find(c => c.likelihood === likelihood && c.impact === impact)
    return cell?.level || 'Low'
  }

  function getMethods(level: string): string[] {
    if (level === 'High') return s.riskMatrix.methodsByLevel.high
    if (level === 'Medium') return s.riskMatrix.methodsByLevel.medium
    return s.riskMatrix.methodsByLevel.low
  }

  const activeLevel = activeCell ? getLevel(activeCell.likelihood, activeCell.impact) : null
  const activeMethods = activeLevel ? getMethods(activeLevel) : []

  return (
    <div ref={ref} className="mt-8">
      <p className="text-xs font-mono text-white/30 uppercase tracking-widest mb-6">Risk Assessment Matrix (per Jane Marrer et al.)</p>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Matrix grid */}
        <div>
          {/* Column headers — Impact */}
          <div className="flex mb-1 pl-20">
            {impacts.map(imp => (
              <div key={imp} className="flex-1 text-center text-xs font-mono text-white/40 py-1">{imp}</div>
            ))}
          </div>
          <div className="flex items-center mb-1 pl-20">
            <div className="flex-1 text-center text-xs font-mono text-white/20 uppercase tracking-widest">Impact →</div>
          </div>

          <div className="flex">
            {/* Row headers — Likelihood */}
            <div className="flex flex-col w-20 flex-shrink-0">
              <div className="text-xs font-mono text-white/20 uppercase tracking-widest writing-vertical mb-2 text-center" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)', height: '100%' }}>← Likelihood</div>
            </div>
            <div className="flex flex-col flex-1 gap-1">
              {likelihoods.map((lik) => (
                <div key={lik} className="flex gap-1">
                  <div className="w-14 flex-shrink-0 flex items-center justify-end pr-2">
                    <span className="text-xs font-mono text-white/40">{lik}</span>
                  </div>
                  {impacts.map((imp) => {
                    const level = getLevel(lik, imp)
                    const color = riskColors[level]
                    const isActive = activeCell?.likelihood === lik && activeCell?.impact === imp
                    return (
                      <motion.button
                        key={imp}
                        className="flex-1 aspect-square rounded-lg flex items-center justify-center text-xs font-mono cursor-pointer transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-signal"
                        style={{
                          backgroundColor: isActive ? color : `${color}20`,
                          color: isActive ? '#fff' : color,
                          border: `1px solid ${color}${isActive ? 'ff' : '40'}`,
                          boxShadow: isActive ? `0 0 16px ${color}50` : 'none',
                        }}
                        onClick={() => setActiveCell(isActive ? null : { likelihood: lik, impact: imp })}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.97 }}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                        transition={{ delay: (likelihoods.indexOf(lik) * 3 + impacts.indexOf(imp)) * 0.05, duration: 0.4 }}
                        aria-label={`${lik} likelihood, ${imp} impact: ${level} risk`}
                      >
                        {level[0]}
                      </motion.button>
                    )
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Legend */}
          <div className="flex gap-4 mt-4 pl-14">
            {Object.entries(riskColors).map(([level, color]) => (
              <div key={level} className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded" style={{ backgroundColor: `${color}40`, border: `1px solid ${color}60` }} />
                <span className="text-xs font-mono text-white/40">{level}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Methods panel */}
        <AnimatePresence mode="wait">
          {activeCell && activeLevel ? (
            <motion.div
              key={`${activeCell.likelihood}-${activeCell.impact}`}
              className="p-5 rounded-2xl border"
              style={{
                backgroundColor: `${riskColors[activeLevel]}08`,
                borderColor: `${riskColors[activeLevel]}30`,
              }}
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 8 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: riskColors[activeLevel] }} />
                <span className="font-mono text-sm font-bold" style={{ color: riskColors[activeLevel] }}>
                  {activeLevel} Risk
                </span>
                <span className="text-xs text-white/30 ml-2">
                  {activeCell.likelihood} likelihood × {activeCell.impact} impact
                </span>
              </div>
              <p className="text-xs font-mono text-white/35 uppercase tracking-wider mb-3">Required validation methods:</p>
              <ul className="space-y-2">
                {activeMethods.map((m, i) => (
                  <li key={i} className="flex gap-2 text-sm text-white/65">
                    <span style={{ color: riskColors[activeLevel] }} className="mt-0.5 flex-shrink-0">▸</span>
                    {m}
                  </li>
                ))}
              </ul>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              className="p-5 rounded-2xl border border-white/[0.06] flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <p className="text-sm text-white/25 text-center font-mono">Click a cell to see required validation methods</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

// QA Pillars
function QualityPillars() {
  const [activePillar, setActivePillar] = useState<string | null>(null)
  const s = section04
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.15 })

  return (
    <div ref={ref} className="mt-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {s.qaStandards.pillars.map((pillar, i) => {
          const isActive = activePillar === pillar.id
          const colors: Record<string, string> = { gcp: '#22d3c8', ich: '#6366f1', cfr11: '#f59e0b' }
          const color = colors[pillar.id] || '#22d3c8'
          return (
            <motion.div
              key={pillar.id}
              className="rounded-2xl border cursor-pointer overflow-hidden transition-all duration-300"
              style={{
                borderColor: isActive ? `${color}60` : 'rgba(255,255,255,0.06)',
                backgroundColor: isActive ? `${color}08` : '#131824',
              }}
              onClick={() => setActivePillar(isActive ? null : pillar.id)}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -2 }}
            >
              {/* Pillar header */}
              <div className="p-5">
                <div
                  className="w-8 h-1 rounded-full mb-4"
                  style={{ backgroundColor: color }}
                />
                <h4 className="font-display font-bold text-white text-lg mb-2">{pillar.name}</h4>
                <p className="text-xs text-white/40 italic leading-relaxed">{pillar.analogy}</p>
              </div>

              {/* Expanded content */}
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 border-t border-white/[0.06] pt-4">
                      <p className="text-sm text-white/60 leading-relaxed mb-4">{pillar.description}</p>
                      {pillar.alcoa && (
                        <div className="space-y-2">
                          <p className="text-xs font-mono text-white/30 uppercase tracking-wider mb-2">ALCOA Principle</p>
                          {pillar.alcoa.map(a => (
                            <div key={a.letter} className="flex gap-2 items-baseline">
                              <span className="font-mono font-bold text-sm w-5 flex-shrink-0" style={{ color }}>{a.letter}</span>
                              <span className="font-medium text-sm text-white/80">{a.word}</span>
                              <span className="text-xs text-white/35">— {a.meaning}</span>
                            </div>
                          ))}
                        </div>
                      )}
                      {pillar.requirements && (
                        <div className="space-y-2 mt-2">
                          {pillar.requirements.map(r => (
                            <div key={r.item} className="flex gap-2">
                              <span style={{ color }} className="mt-0.5 flex-shrink-0 text-xs">▸</span>
                              <div>
                                <span className="text-sm font-medium text-white/80">{r.item}</span>
                                <p className="text-xs text-white/40">{r.desc}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                      {pillar.footer && <p className="text-xs text-white/35 italic mt-3">{pillar.footer}</p>}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

export function Section04Validation() {
  const s = section04

  return (
    <section id="section-04">
      {/* Grave opener — dark with amber glow */}
      <div className="bg-lab" style={{ background: 'radial-gradient(ellipse 60% 40% at 50% 30%, rgba(245,158,11,0.04) 0%, #0a0d14 70%)' }}>
        <ChapterOpener num={s.chapterNum} stage={s.stage} title={s.title} promise={s.promise} />
        <SDLCMirror />
      </div>

      {/* Second pilot hook */}
      <div className="px-8 lg:px-24 py-20 bg-lab-mid">
        <div className="max-w-3xl mx-auto">
          <motion.div
            className="text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="text-6xl mb-6">✈</div>
            <h2 className="font-display font-bold text-3xl text-white mb-4" style={{ letterSpacing: '-0.02em' }}>
              {s.hook.heading}
            </h2>
            <p className="text-lg text-white/60 leading-relaxed max-w-2xl mx-auto">{s.hook.body}</p>
          </motion.div>
          <SecondPilotIllustration />
        </div>
      </div>

      {/* Why critical */}
      <SectionBlock>
        <H2>{s.whyCritical.heading}</H2>
        <SafetyCallout>
          <ul className="space-y-2">
            {s.whyCritical.points.map((p, i) => (
              <li key={i} className="leading-relaxed">{p}</li>
            ))}
          </ul>
        </SafetyCallout>
      </SectionBlock>

      {/* Five steps — light */}
      <div className="ground-light">
        <SectionBlock light>
          <H2 light>{s.fiveSteps.heading}</H2>
          <StepList
            steps={s.fiveSteps.steps}
            accentColor="#f59e0b"
            light
          />
        </SectionBlock>
      </div>

      {/* Validation methods */}
      <SectionBlock>
        <H2>{s.methods.heading}</H2>
        <div className="space-y-4 mt-6">
          {s.methods.list.map(method => (
            <div key={method.id} className="p-5 rounded-2xl card-surface-dark border">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-mono text-caution uppercase tracking-wider bg-caution/10 border border-caution/20 px-2 py-0.5 rounded">{method.tier}</span>
                <h4 className="font-display font-semibold text-white">{method.name}</h4>
              </div>
              <p className="text-sm text-white/60 leading-relaxed">{method.description}</p>
            </div>
          ))}
        </div>
      </SectionBlock>

      {/* Tools */}
      <div className="ground-light">
        <SectionBlock light>
          <H2 light>{s.tools.heading}</H2>
          <div className="space-y-4 mt-4">
            {s.tools.list.map(tool => (
              <div key={tool.name} className="flex gap-4 p-5 rounded-2xl border border-stone-200 bg-white">
                <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-lg text-amber-600 flex-shrink-0">
                  {tool.icon}
                </div>
                <div>
                  <h4 className="font-display font-semibold text-stone-900 mb-1">{tool.name}</h4>
                  <p className="text-sm text-stone-600 leading-relaxed">{tool.description}</p>
                </div>
              </div>
            ))}
          </div>
        </SectionBlock>
      </div>

      <BreatherBand quote="Not every program needs double programming. Risk blends likelihood with impact." />

      {/* Risk matrix — dark, signature set-piece */}
      <SectionBlock>
        <H2>{s.riskMatrix.heading}</H2>
        <Body>{s.riskMatrix.intro}</Body>
        <Body>{s.riskMatrix.body}</Body>
        <RiskMatrix />
      </SectionBlock>

      {/* Automated tools */}
      <SectionBlock>
        <H2>{s.automatedTools.heading}</H2>
        <Body>{s.automatedTools.body}</Body>
      </SectionBlock>

      {/* QA Standards — light */}
      <div className="ground-light">
        <div className="px-8 lg:px-24 py-16">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display font-bold text-2xl lg:text-3xl mb-3 text-stone-900" style={{ letterSpacing: '-0.02em' }}>
              {s.qaStandards.heading}
            </h2>
            <p className="text-base text-stone-600 mb-8">{s.qaStandards.intro}</p>
            <ALCOAIllustration />
            <QualityPillars />
          </div>
        </div>
      </div>

      {/* Documentation */}
      <SectionBlock>
        <H2>{s.documentation.heading}</H2>
        <AuditTrailIllustration />
        <div className="space-y-0 mt-6">
          {s.documentation.items.map(item => (
            <div key={item.name} className="flex gap-5 py-6 border-b border-white/[0.06] last:border-0">
              <div className="w-8 h-8 rounded-full bg-caution/20 border border-caution/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-caution text-xs">✈</span>
              </div>
              <div>
                <div className="flex items-baseline gap-2 mb-1">
                  <h4 className="font-display font-semibold text-white">{item.name}</h4>
                  <span className="text-xs font-mono text-caution/60 italic">— {item.analogy}</span>
                </div>
                <p className="text-sm text-white/55 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </SectionBlock>
    </section>
  )
}
