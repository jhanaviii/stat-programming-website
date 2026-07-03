import { motion } from 'framer-motion'
import { useInView } from '../../hooks/useInView'

interface Step {
  num: number
  title: string
  description: string
  tag?: string
  code?: string
}

interface StepListProps {
  steps: Step[]
  accentColor?: string
  light?: boolean
}

export function StepList({ steps, accentColor = '#22d3c8', light }: StepListProps) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.1 })

  return (
    <div ref={ref} className="space-y-0">
      {steps.map((step, i) => (
        <motion.div
          key={step.num}
          className={`flex gap-6 py-8 border-b last:border-0 ${
            light ? 'border-stone-100' : 'border-white/[0.06]'
          }`}
          initial={{ opacity: 0, x: -16 }}
          animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -16 }}
          transition={{ delay: i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Number */}
          <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center">
            <span
              className="font-mono text-2xl font-bold tabular-nums"
              style={{ color: accentColor }}
            >
              {String(step.num).padStart(2, '0')}
            </span>
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-2">
              <h4 className={`font-display font-semibold text-lg ${light ? 'text-stone-900' : 'text-white'}`}>
                {step.title}
              </h4>
              {step.tag && (
                <span
                  className="text-xs font-mono px-2 py-0.5 rounded"
                  style={{
                    color: accentColor,
                    backgroundColor: `${accentColor}15`,
                    border: `1px solid ${accentColor}25`,
                  }}
                >
                  {step.tag}
                </span>
              )}
            </div>
            <p className={`text-base leading-relaxed ${light ? 'text-stone-600' : 'text-white/60'}`}>
              {step.description}
            </p>
            {step.code && (
              <pre className="mt-4 text-sm font-mono bg-lab-card border border-white/[0.06] rounded-xl p-4 overflow-x-auto text-white/70 leading-relaxed">
                <code>{step.code}</code>
              </pre>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  )
}
