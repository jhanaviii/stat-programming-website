import { motion } from 'framer-motion'
import { useInView } from '../../../hooks/useInView'

// 4.1 Second Pilot — dual cockpit
export function SecondPilotIllustration() {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.2 })

  return (
    <div ref={ref} className="rounded-2xl border border-white/[0.08] bg-lab-card overflow-hidden">
      <div className="px-5 py-3 border-b border-white/[0.06] flex items-center gap-2">
        <div className="flex gap-1.5"><div className="w-3 h-3 rounded-full bg-fail/50"/><div className="w-3 h-3 rounded-full bg-caution/50"/><div className="w-3 h-3 rounded-full bg-pass/50"/></div>
        <span className="text-xs font-mono text-white/30 ml-2">The Second Pilot — Independent Verification</span>
      </div>
      <div className="p-6">
        <svg viewBox="0 0 560 200" className="w-full h-auto" aria-label="Second pilot validation diagram">
          {/* Cockpit frame */}
          <motion.rect x="40" y="30" width="480" height="120" rx="16"
            fill="rgba(245,158,11,0.05)" stroke="rgba(245,158,11,0.3)" strokeWidth="1.5"
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : { opacity: 0 }} transition={{ duration: 0.6 }} />

          {/* Windshield */}
          <motion.ellipse cx="280" cy="30" rx="160" ry="20"
            fill="rgba(245,158,11,0.08)" stroke="rgba(245,158,11,0.2)" strokeWidth="1"
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : { opacity: 0 }} transition={{ delay: 0.2 }} />

          {/* Pilot A */}
          <motion.g initial={{ opacity: 0, x: -10 }} animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }} transition={{ delay: 0.3 }}>
            <circle cx="130" cy="80" r="20" fill="rgba(34,211,200,0.15)" stroke="#22d3c8" strokeWidth="1.5" />
            <text x="130" y="85" textAnchor="middle" fontSize="18">👤</text>
            <text x="130" y="110" textAnchor="middle" fill="#22d3c8" fontSize="9" fontFamily="monospace">Programmer A</text>
            {/* Checklist */}
            {['Derive AVAL','Calculate CHG','Apply flags'].map((item, i) => (
              <g key={item}>
                <circle cx="75" cy={130 + i*16} r="4" fill="rgba(34,211,200,0.2)" stroke="#22d3c8" strokeWidth="1" />
                <text x="85" y={134 + i*16} fill="rgba(255,255,255,0.4)" fontSize="8" fontFamily="monospace">{item}</text>
              </g>
            ))}
          </motion.g>

          {/* Pilot B */}
          <motion.g initial={{ opacity: 0, x: 10 }} animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 10 }} transition={{ delay: 0.4 }}>
            <circle cx="430" cy="80" r="20" fill="rgba(99,102,241,0.15)" stroke="#6366f1" strokeWidth="1.5" />
            <text x="430" y="85" textAnchor="middle" fontSize="18">👤</text>
            <text x="430" y="110" textAnchor="middle" fill="#6366f1" fontSize="9" fontFamily="monospace">Programmer B</text>
            {['Derive AVAL','Calculate CHG','Apply flags'].map((item, i) => (
              <g key={item}>
                <circle cx="375" cy={130 + i*16} r="4" fill="rgba(99,102,241,0.2)" stroke="#6366f1" strokeWidth="1" />
                <text x="385" y={134 + i*16} fill="rgba(255,255,255,0.4)" fontSize="8" fontFamily="monospace">{item}</text>
              </g>
            ))}
          </motion.g>

          {/* PROC COMPARE node in centre */}
          <motion.g initial={{ opacity: 0, scale: 0 }} animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
            style={{ transformOrigin: '280px 90px' }} transition={{ delay: 0.6, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
            <rect x="220" y="60" width="120" height="60" rx="12"
              fill="rgba(16,185,129,0.15)" stroke="#10b981" strokeWidth="1.5" />
            <text x="280" y="84" textAnchor="middle" fill="#10b981" fontSize="9" fontFamily="monospace" fontWeight="bold">PROC COMPARE</text>
            <text x="280" y="97" textAnchor="middle" fill="#10b981" fontSize="8" fontFamily="monospace">Datasets are</text>
            <text x="280" y="109" textAnchor="middle" fill="#10b981" fontSize="8" fontFamily="monospace">identical ✓</text>
          </motion.g>

          {/* Arrows to centre */}
          <motion.path d="M155 90 L215 90" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" strokeDasharray="4 2"
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : { opacity: 0 }} transition={{ delay: 0.7 }} />
          <motion.path d="M405 90 L345 90" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" strokeDasharray="4 2"
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : { opacity: 0 }} transition={{ delay: 0.7 }} />

          {/* Label */}
          <text x="280" y="190" textAnchor="middle" fill="rgba(255,255,255,0.2)" fontSize="9" fontFamily="monospace">
            Two independent routes → one verified result
          </text>
        </svg>
      </div>
    </div>
  )
}

// 4.2 ALCOA Principle visual
export function ALCOAIllustration() {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.2 })
  const letters = [
    { l: 'A', word: 'Attributable', meaning: 'Who created it', color: '#22d3c8' },
    { l: 'L', word: 'Legible', meaning: 'Readable', color: '#6366f1' },
    { l: 'C', word: 'Contemporaneous', meaning: 'Recorded when it happened', color: '#8b5cf6' },
    { l: 'O', word: 'Original', meaning: 'First recording', color: '#f59e0b' },
    { l: 'A', word: 'Accurate', meaning: 'Correct & complete', color: '#10b981' },
  ]

  return (
    <div ref={ref} className="rounded-2xl border border-white/[0.08] bg-lab-card overflow-hidden">
      <div className="px-5 py-3 border-b border-white/[0.06] flex items-center gap-2">
        <div className="flex gap-1.5"><div className="w-3 h-3 rounded-full bg-fail/50"/><div className="w-3 h-3 rounded-full bg-caution/50"/><div className="w-3 h-3 rounded-full bg-pass/50"/></div>
        <span className="text-xs font-mono text-white/30 ml-2">ALCOA — The GCP Data Quality Principle</span>
      </div>
      <div className="p-6 flex flex-col sm:flex-row gap-3">
        {letters.map((item, i) => (
          <motion.div key={`${item.l}${i}`}
            className="flex-1 flex flex-col items-center text-center p-4 rounded-xl border"
            style={{ borderColor: `${item.color}30`, backgroundColor: `${item.color}08` }}
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ delay: i * 0.1, duration: 0.5 }}>
            <span className="font-display font-bold text-4xl leading-none mb-2" style={{ color: item.color }}>{item.l}</span>
            <span className="text-xs font-semibold text-white mb-1">{item.word}</span>
            <span className="text-xs text-white/35 leading-tight">{item.meaning}</span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

// 4.3 Audit Trail / Traceability thread
export function AuditTrailIllustration() {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.2 })
  const stages = [
    { label: 'Raw EDC', icon: '◎', color: '#22d3c8' },
    { label: 'SDTM', icon: '⬡', color: '#6366f1' },
    { label: 'ADaM', icon: '⟨⟩', color: '#8b5cf6' },
    { label: 'Table', icon: '▦', color: '#10b981' },
  ]

  return (
    <div ref={ref} className="rounded-2xl border border-white/[0.08] bg-lab-card overflow-hidden">
      <div className="px-5 py-3 border-b border-white/[0.06] flex items-center gap-2">
        <div className="flex gap-1.5"><div className="w-3 h-3 rounded-full bg-fail/50"/><div className="w-3 h-3 rounded-full bg-caution/50"/><div className="w-3 h-3 rounded-full bg-pass/50"/></div>
        <span className="text-xs font-mono text-white/30 ml-2">Audit Trail — GPS Tracking for Every Data Point</span>
      </div>
      <div className="p-6">
        <svg viewBox="0 0 560 130" className="w-full h-auto" aria-label="Audit trail traceability diagram">
          {/* Thread line */}
          <motion.path d="M60 65 L500 65" stroke="rgba(34,211,200,0.3)" strokeWidth="2" strokeDasharray="6 3"
            initial={{ pathLength: 0 }} animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{ duration: 1, delay: 0.3 }} />

          {/* Black box flight recorder */}
          <motion.g initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : { opacity: 0 }} transition={{ delay: 0.2 }}>
            <rect x="10" y="48" width="40" height="34" rx="6" fill="rgba(245,158,11,0.2)" stroke="#f59e0b" strokeWidth="1.5"/>
            <text x="30" y="63" textAnchor="middle" fill="#f59e0b" fontSize="9" fontFamily="monospace" fontWeight="bold">✈</text>
            <text x="30" y="75" textAnchor="middle" fill="#f59e0b" fontSize="7" fontFamily="monospace">Black Box</text>
          </motion.g>

          {/* Stage nodes */}
          {stages.map((s, i) => (
            <motion.g key={s.label}
              initial={{ opacity: 0, y: -8 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
              transition={{ delay: 0.4 + i * 0.15, duration: 0.5 }}>
              <circle cx={90 + i * 135} cy="65" r="22"
                fill={`${s.color}15`} stroke={s.color} strokeWidth="1.5" />
              <text x={90 + i * 135} y="61" textAnchor="middle" fill={s.color} fontSize="12" fontFamily="monospace">{s.icon}</text>
              <text x={90 + i * 135} y="74" textAnchor="middle" fill={s.color} fontSize="8" fontFamily="monospace">{s.label}</text>
              {/* Arrow label */}
              {i > 0 && (
                <text x={90 + i * 135 - 67} y="52" textAnchor="middle" fill="rgba(255,255,255,0.2)" fontSize="7" fontFamily="monospace">→</text>
              )}
            </motion.g>
          ))}

          {/* Traceability label */}
          <text x="280" y="118" textAnchor="middle" fill="rgba(255,255,255,0.2)" fontSize="9" fontFamily="monospace">
            Every number traceable: raw data → SDTM → ADaM → final table
          </text>
        </svg>
      </div>
    </div>
  )
}
