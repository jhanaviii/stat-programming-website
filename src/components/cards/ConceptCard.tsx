import { motion } from 'framer-motion'
import { useInView } from '../../hooks/useInView'

interface ConceptCardProps {
  icon?: string
  title: string
  description: string
  accent?: string
  light?: boolean
  delay?: number
}

export function ConceptCard({ icon, title, description, accent = '#22d3c8', light, delay = 0 }: ConceptCardProps) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.2 })

  return (
    <motion.div
      ref={ref}
      className={`p-6 rounded-2xl border transition-all duration-200 cursor-default ${
        light ? 'card-surface-light' : 'card-surface-dark'
      }`}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={{ delay, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -3, borderColor: `${accent}40` }}
    >
      {icon && (
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-xl mb-4"
          style={{ backgroundColor: `${accent}15`, color: accent }}
        >
          {icon}
        </div>
      )}
      <h4 className={`font-display font-semibold text-base mb-2 ${light ? 'text-stone-900' : 'text-white'}`}>
        {title}
      </h4>
      <p className={`text-sm leading-relaxed ${light ? 'text-stone-600' : 'text-white/55'}`}>
        {description}
      </p>
    </motion.div>
  )
}
