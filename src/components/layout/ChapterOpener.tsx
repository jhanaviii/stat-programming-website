import { motion } from 'framer-motion'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { fadeUp } from '../../lib/motion'

const stageColors: Record<string, string> = {
  capture: '#22d3c8',
  standardize: '#6366f1',
  program: '#8b5cf6',
  validate: '#f59e0b',
  submit: '#10b981',
}

interface ChapterOpenerProps {
  num: string
  stage: string
  title: string
  promise: string
}

export function ChapterOpener({ num, stage, title, promise }: ChapterOpenerProps) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.2 })
  const reduced = useReducedMotion()
  const color = stageColors[stage] || '#22d3c8'
  const variants = reduced ? { hidden: { opacity: 0 }, visible: { opacity: 1 } } : fadeUp

  return (
    <div ref={ref} className="relative min-h-[70vh] flex flex-col justify-center py-24 px-8 lg:px-24 overflow-hidden">
      {/* Ghost numeral */}
      <motion.span
        className="absolute right-0 bottom-0 font-display font-bold select-none pointer-events-none leading-none"
        style={{
          fontSize: 'clamp(8rem, 20vw, 18rem)',
          color: `${color}08`,
          lineHeight: 0.85,
        }}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        {num}
      </motion.span>

      <div className="relative z-10 max-w-3xl">
        {/* Stage pill */}
        <motion.div
          className="inline-flex items-center gap-2 mb-6"
          variants={variants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <div
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}` }}
          />
          <span className="font-mono text-xs uppercase tracking-widest" style={{ color }}>
            Stage {num}
          </span>
        </motion.div>

        {/* Chapter title */}
        <motion.h2
          className="font-display text-chapter font-bold leading-tight text-white mb-4"
          style={{ letterSpacing: '-0.02em' }}
          variants={variants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          transition={{ delay: 0.1 }}
        >
          {title}
        </motion.h2>

        {/* Promise */}
        <motion.p
          className="text-lg text-white/50 font-body leading-relaxed"
          variants={variants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          transition={{ delay: 0.2 }}
        >
          {promise}
        </motion.p>
      </div>

      {/* Bottom fade to content */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-b from-transparent to-lab pointer-events-none" />
    </div>
  )
}
