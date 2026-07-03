import { motion } from 'framer-motion'
import { useInView } from '../../hooks/useInView'

const sdlcSteps = ['Requirements', 'Design', 'Build', 'Test', 'Deploy']
const clinicalSteps = ['Protocol', 'SDTM/ADaM Spec', 'SAS Programming', 'Validation', 'Submission']

export function SDLCMirror() {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.2 })

  return (
    <div ref={ref} className="px-8 lg:px-24 py-8">
      <div className="max-w-4xl mx-auto">
        <p className="text-xs font-mono text-white/25 uppercase tracking-widest mb-4">SDLC parallel</p>
        <div className="grid grid-cols-5 gap-2">
          {sdlcSteps.map((step, i) => (
            <motion.div
              key={step}
              className="text-center"
              initial={{ opacity: 0, y: 8 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
            >
              <div className="text-xs font-mono text-signal/60 mb-1">{step}</div>
              <div className="h-px bg-signal/20 my-1" />
              <div className="text-xs font-mono text-white/35">{clinicalSteps[i]}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
