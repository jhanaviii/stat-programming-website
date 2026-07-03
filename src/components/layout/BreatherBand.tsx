import { motion } from 'framer-motion'
import { useInView } from '../../hooks/useInView'

interface BreatherBandProps {
  quote?: string
  light?: boolean
}

export function BreatherBand({ quote, light }: BreatherBandProps) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.3 })

  return (
    <div
      ref={ref}
      className={`py-24 px-8 flex items-center justify-center ${light ? 'ground-light' : 'bg-lab'}`}
    >
      {quote && (
        <motion.p
          className={`max-w-2xl text-center text-xl lg:text-2xl font-display font-medium leading-relaxed ${light ? 'text-stone-700' : 'text-white/40'}`}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          {quote}
        </motion.p>
      )}
    </div>
  )
}
