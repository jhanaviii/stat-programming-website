import { motion } from 'framer-motion'
import { useInView } from '../../hooks/useInView'

interface CodeDiptychProps {
  principle: string
  subtitle: string
  description: string
  withoutCode: string
  withCode: string
}

export function CodeDiptych({ principle, subtitle, description, withoutCode, withCode }: CodeDiptychProps) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.15 })

  return (
    <motion.div
      ref={ref}
      className="py-8"
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-baseline gap-3 mb-2">
          <h4 className="font-display font-bold text-xl text-white">{principle}</h4>
          <span className="text-base text-white/40">— {subtitle}</span>
        </div>
        <p className="text-sm text-white/55 leading-relaxed max-w-xl">{description}</p>
      </div>

      {/* Side-by-side panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Without GPP */}
        <div className="rounded-xl overflow-hidden border border-fail/25 bg-[#0d1117]">
          <div className="flex items-center gap-2 px-4 py-2.5 border-b border-fail/15 bg-fail/5">
            <div className="w-2 h-2 rounded-full bg-fail" />
            <span className="text-xs font-mono text-fail/80 uppercase tracking-wide">Without GPP</span>
          </div>
          <pre className="p-4 text-sm font-mono text-white/55 leading-relaxed overflow-x-auto whitespace-pre-wrap">
            {withoutCode}
          </pre>
        </div>

        {/* With GPP */}
        <div className="rounded-xl overflow-hidden border border-pass/25 bg-[#0d1117]">
          <div className="flex items-center gap-2 px-4 py-2.5 border-b border-pass/15 bg-pass/5">
            <div className="w-2 h-2 rounded-full bg-pass" />
            <span className="text-xs font-mono text-pass/80 uppercase tracking-wide">With GPP</span>
          </div>
          <pre className="p-4 text-sm font-mono text-white/75 leading-relaxed overflow-x-auto whitespace-pre-wrap">
            {withCode}
          </pre>
        </div>
      </div>
    </motion.div>
  )
}
