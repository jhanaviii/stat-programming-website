import { motion } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export function HeroSection() {
  const reduced = useReducedMotion()

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-lab grid-bg"
    >
      {/* Radial gradient backdrop */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(34,211,200,0.04) 0%, transparent 70%)',
        }}
      />

      {/* Particle dots (subtle) */}
      {!reduced && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {Array.from({ length: 12 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-signal/20"
              style={{
                left: `${10 + (i * 8) % 80}%`,
                top: `${15 + (i * 13) % 70}%`,
              }}
              animate={{
                opacity: [0.1, 0.5, 0.1],
                scale: [0.8, 1.2, 0.8],
              }}
              transition={{
                duration: 3 + i * 0.5,
                repeat: Infinity,
                delay: i * 0.3,
              }}
            />
          ))}
        </div>
      )}

      {/* Central content */}
      <div className="relative z-10 text-center px-8 max-w-4xl">
        {/* Glowing data point protagonist */}
        <motion.div
          className="flex justify-center mb-10"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reduced ? 0.3 : 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            className="relative"
            animate={reduced ? {} : {
              filter: [
                'drop-shadow(0 0 16px rgba(34,211,200,0.4))',
                'drop-shadow(0 0 40px rgba(34,211,200,0.7))',
                'drop-shadow(0 0 16px rgba(34,211,200,0.4))',
              ],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <div
              className="w-5 h-5 rounded-full bg-signal"
              style={{ boxShadow: '0 0 32px rgba(34,211,200,0.6), 0 0 64px rgba(34,211,200,0.2)' }}
            />
          </motion.div>
        </motion.div>

        {/* Overline */}
        <motion.p
          className="font-mono text-xs uppercase tracking-[0.3em] text-signal/60 mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: reduced ? 0 : 0.4, duration: 0.6 }}
        >
          Statistical Programming · Clinical Trials
        </motion.p>

        {/* Hero statement */}
        <motion.h1
          className="font-display font-bold text-hero leading-[1.08] text-white mb-6"
          style={{ letterSpacing: '-0.03em' }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduced ? 0 : 0.6, duration: reduced ? 0.3 : 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          The SAS &amp; CDISC
          <br />
          <span
            className="signal-glow"
            style={{ color: '#22d3c8' }}
          >
            Programmer's Guide
          </span>
        </motion.h1>

        {/* Subhead */}
        <motion.p
          className="text-lg lg:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: reduced ? 0 : 0.9, duration: 0.6 }}
        >
          A researcher discovers a molecule that could treat Alzheimer's disease.
          Ten years later, it becomes a life-saving medication.
          Between these moments lies a clinical trial — and at its heart sits the{' '}
          <span className="text-white/80 font-medium">statistical programmer</span>.
        </motion.p>

        {/* Scroll cue */}
        <motion.div
          className="flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: reduced ? 0 : 1.4, duration: 0.6 }}
        >
          <p className="font-mono text-xs text-white/25 uppercase tracking-widest">Begin the journey</p>
          <motion.div
            className="w-px h-12 bg-gradient-to-b from-signal/40 to-transparent"
            animate={reduced ? {} : { opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-lab pointer-events-none" />
    </section>
  )
}
