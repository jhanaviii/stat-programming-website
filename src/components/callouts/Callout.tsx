import { motion } from 'framer-motion'
import { useInView } from '../../hooks/useInView'
import { useLens } from '../../providers/LensProvider'
import type { LensAnalogy, LensId } from '../../content/lenses'

// PullQuote
export function PullQuote({ children }: { children: React.ReactNode }) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.3 })
  return (
    <motion.div
      ref={ref}
      className="py-16 px-8 text-center"
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.7 }}
    >
      <p className="max-w-2xl mx-auto text-2xl lg:text-3xl font-display font-medium text-white/70 leading-relaxed italic">
        "{children}"
      </p>
    </motion.div>
  )
}

// SafetyCallout
export function SafetyCallout({ children }: { children: React.ReactNode }) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.2 })
  return (
    <motion.div
      ref={ref}
      className="flex gap-4 p-5 rounded-xl bg-caution/5 border border-caution/20"
      initial={{ opacity: 0, y: 8 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex-shrink-0 w-1 self-stretch rounded-full bg-caution" />
      <div className="text-sm text-caution/90 leading-relaxed">{children}</div>
    </motion.div>
  )
}

// DefinitionCallout
export function DefinitionCallout({ term, children }: { term: string; children: React.ReactNode }) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.2 })
  return (
    <motion.div
      ref={ref}
      className="flex gap-3 p-4 rounded-xl bg-signal/5 border border-signal/15 my-4"
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <code className="mono-token self-start flex-shrink-0">{term}</code>
      <p className="text-sm text-white/60 leading-relaxed">{children}</p>
    </motion.div>
  )
}

const lensColors: Record<LensId, string> = {
  plain: '#94a3b8',
  cs: '#22d3c8',
  lifesci: '#6366f1',
  business: '#f59e0b',
}

const lensIcons: Record<LensId, string> = {
  plain: '◎',
  cs: '⟨/⟩',
  lifesci: '⚗',
  business: '◈',
}

// AnalogyCallout — lens-aware
export function AnalogyCallout({ analogies, light }: { analogies: LensAnalogy; light?: boolean }) {
  const { lens } = useLens()
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.2 })
  const color = lensColors[lens]
  const icon = lensIcons[lens]
  const text = analogies[lens]

  return (
    <motion.div
      ref={ref}
      className="flex gap-4 p-5 rounded-xl border my-6"
      style={{ backgroundColor: `${color}08`, borderColor: `${color}25` }}
      initial={{ opacity: 0, y: 8 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex-shrink-0 w-1 self-stretch rounded-full" style={{ backgroundColor: color }} />
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-2">
          <span className="font-mono text-sm" style={{ color }}>{icon}</span>
          <span className="text-xs font-mono uppercase tracking-wider" style={{ color }}>
            {lens === 'plain' ? 'Plain language' : lens === 'cs' ? 'CS / Tech' : lens === 'lifesci' ? 'Life Sciences' : 'Business'} lens
          </span>
        </div>
        <p className={`text-sm leading-relaxed ${light ? 'text-stone-700' : 'text-white/70'}`}>{text}</p>
      </div>
    </motion.div>
  )
}
