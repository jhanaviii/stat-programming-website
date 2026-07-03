import { motion } from 'framer-motion'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const stageIcons: Record<string, string> = {
  capture: '◉',
  standardize: '⬡',
  program: '⟨/⟩',
  validate: '✓',
  submit: '▲',
}

interface TransitionBridgeProps {
  fromStage: string
  toStage: string
  handoff: string
}

export function TransitionBridge({ fromStage, toStage, handoff }: TransitionBridgeProps) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.3 })
  const reduced = useReducedMotion()

  return (
    <div
      ref={ref}
      className="relative min-h-[40vh] flex flex-col items-center justify-center py-24 px-8 text-center overflow-hidden bg-lab"
    >
      {/* Background gradient */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(34,211,200,0.3) 0%, transparent 70%)',
        }}
      />

      {/* Morphing data point icons */}
      <motion.div
        className="flex items-center gap-6 mb-10 relative z-10"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: reduced ? 0.15 : 0.8, delay: reduced ? 0 : 0.2 }}
      >
        <span className="font-mono text-2xl text-signal/40">{stageIcons[fromStage]}</span>
        <motion.div
          className="w-16 h-px bg-gradient-to-r from-signal/40 to-signal"
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: reduced ? 0.15 : 0.6, delay: reduced ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: 'left' }}
        />
        <motion.div
          className="w-3 h-3 rounded-full bg-signal"
          style={{ boxShadow: '0 0 16px rgba(34,211,200,0.6)' }}
          animate={inView && !reduced ? {
            scale: [1, 1.3, 1],
            boxShadow: ['0 0 16px rgba(34,211,200,0.6)', '0 0 32px rgba(34,211,200,0.9)', '0 0 16px rgba(34,211,200,0.6)'],
          } : {}}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
        />
        <motion.div
          className="w-16 h-px bg-gradient-to-r from-signal to-signal/40"
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: reduced ? 0.15 : 0.6, delay: reduced ? 0 : 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: 'left' }}
        />
        <span className="font-mono text-2xl text-signal/80">{stageIcons[toStage]}</span>
      </motion.div>

      {/* Handoff sentence */}
      <motion.blockquote
        className="relative z-10 max-w-2xl"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: reduced ? 0.15 : 0.7, delay: reduced ? 0 : 0.3, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="text-xl lg:text-2xl font-display font-medium text-white/70 leading-relaxed italic">
          "{handoff}"
        </p>
      </motion.blockquote>
    </div>
  )
}
