import { motion } from 'framer-motion'
import { useInView } from '../../../hooks/useInView'

// 5.1 eCTD Module structure
export function ECTDModulesIllustration() {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.2 })
  const modules = [
    { num: '1', label: 'Administrative', color: '#94a3b8', items: ['Cover letter', 'Application form'] },
    { num: '2', label: 'Summaries', color: '#6366f1', items: ['Clinical overview', 'Summary'] },
    { num: '3', label: 'Quality', color: '#22d3c8', items: ['Drug substance', 'Drug product'] },
    { num: '4', label: 'Nonclinical', color: '#8b5cf6', items: ['Study reports', 'Literature'] },
    { num: '5', label: 'Clinical', color: '#10b981', items: ['CSR', 'Datasets', 'TFLs'] },
  ]

  return (
    <div ref={ref} className="rounded-2xl border border-white/[0.08] bg-lab-card overflow-hidden">
      <div className="px-5 py-3 border-b border-white/[0.06] flex items-center gap-2">
        <div className="flex gap-1.5"><div className="w-3 h-3 rounded-full bg-fail/50"/><div className="w-3 h-3 rounded-full bg-caution/50"/><div className="w-3 h-3 rounded-full bg-pass/50"/></div>
        <span className="text-xs font-mono text-white/30 ml-2">eCTD — The Standard Briefcase Structure</span>
      </div>
      <div className="p-6">
        <svg viewBox="0 0 560 200" className="w-full h-auto" aria-label="eCTD module structure">
          {/* Briefcase outline */}
          <motion.rect x="40" y="50" width="480" height="130" rx="16"
            fill="rgba(16,185,129,0.04)" stroke="rgba(16,185,129,0.2)" strokeWidth="1.5"
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : { opacity: 0 }} transition={{ duration: 0.5 }} />
          {/* Handle */}
          <motion.path d="M220 50 Q280 20 340 50" stroke="rgba(16,185,129,0.3)" strokeWidth="2" fill="none"
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : { opacity: 0 }} transition={{ delay: 0.2 }} />

          {/* Module tabs */}
          {modules.map((m, i) => (
            <motion.g key={m.num}
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ delay: i * 0.12 + 0.3, duration: 0.5 }}>
              {/* Tab */}
              <rect x={55 + i * 92} y="45" width="80" height="22" rx="6 6 0 0"
                fill={`${m.color}20`} stroke={m.color} strokeWidth="1" />
              <text x={95 + i * 92} y="60" textAnchor="middle" fill={m.color} fontSize="8" fontFamily="monospace" fontWeight="bold">M{m.num}</text>

              {/* Body */}
              <rect x={55 + i * 92} y="67" width="80" height="95" rx="0 0 8 8"
                fill={`${m.color}08`} stroke={`${m.color}30`} strokeWidth="1" />
              <text x={95 + i * 92} y="88" textAnchor="middle" fill={m.color} fontSize="8" fontFamily="monospace" fontWeight="bold">{m.label}</text>
              {m.items.map((item, j) => (
                <text key={item} x={95 + i * 92} y={104 + j * 14} textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="7" fontFamily="monospace">{item}</text>
              ))}
            </motion.g>
          ))}

          {/* Highlight M5 as stat programmer's domain */}
          <motion.rect x="503" y="45" width="80" height="22" rx="6 6 0 0"
            fill="transparent" stroke="#10b981" strokeWidth="2"
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.9 }} />

          <text x="280" y="190" textAnchor="middle" fill="rgba(255,255,255,0.2)" fontSize="9" fontFamily="monospace">
            Module 5 (Clinical) — your primary domain as a statistical programmer
          </text>
        </svg>
      </div>
    </div>
  )
}

// 5.2 Define-XML traceability map
export function DefineXMLIllustration() {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.2 })

  return (
    <div ref={ref} className="rounded-2xl border border-white/[0.08] bg-lab-card overflow-hidden">
      <div className="px-5 py-3 border-b border-white/[0.06] flex items-center gap-2">
        <div className="flex gap-1.5"><div className="w-3 h-3 rounded-full bg-fail/50"/><div className="w-3 h-3 rounded-full bg-caution/50"/><div className="w-3 h-3 rounded-full bg-pass/50"/></div>
        <span className="text-xs font-mono text-white/30 ml-2">Define-XML — The Ingredient List & Map</span>
      </div>
      <div className="p-6">
        <svg viewBox="0 0 560 200" className="w-full h-auto" aria-label="Define-XML traceability map">
          {/* Dataset "plate" */}
          <motion.rect x="180" y="60" width="200" height="100" rx="12"
            fill="rgba(16,185,129,0.08)" stroke="rgba(16,185,129,0.4)" strokeWidth="1.5"
            initial={{ opacity: 0, scale: 0.9 }} animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5 }} style={{ transformOrigin: '280px 110px' }} />
          <text x="280" y="85" textAnchor="middle" fill="#10b981" fontSize="9" fontFamily="monospace" fontWeight="bold">ADLB Dataset</text>

          {/* Variable rows */}
          {[['USUBJID','SUB-001'],['PARAMCD','CHOL'],['AVAL','195.2'],['CHG','-45.2']].map(([k,v], i) => (
            <motion.g key={k}
              initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}>
              <text x="210" y={102 + i * 14} fill="rgba(255,255,255,0.5)" fontSize="8" fontFamily="monospace">{k}</text>
              <text x="310" y={102 + i * 14} fill="rgba(255,255,255,0.7)" fontSize="8" fontFamily="monospace">{v}</text>
            </motion.g>
          ))}

          {/* Annotation lines to labels */}
          {[
            { from: [180, 90], to: [80, 50], label: 'Variable name', sublabel: 'type, length, format', color: '#22d3c8' },
            { from: [380, 110], to: [480, 80], label: 'Derivation', sublabel: 'AVAL−BASE per SAP §9.3', color: '#8b5cf6' },
            { from: [280, 160], to: [280, 185], label: 'Origin: Central Lab', sublabel: '', color: '#f59e0b' },
          ].map((ann, i) => (
            <motion.g key={i}
              initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: 0.6 + i * 0.15 }}>
              <line x1={ann.from[0]} y1={ann.from[1]} x2={ann.to[0]} y2={ann.to[1]}
                stroke={ann.color} strokeWidth="1" strokeDasharray="3 2" opacity="0.6" />
              <circle cx={ann.to[0]} cy={ann.to[1]} r="3" fill={ann.color} opacity="0.8" />
              <text x={ann.to[0]} y={ann.to[1] - 6} textAnchor="middle" fill={ann.color} fontSize="7.5" fontFamily="monospace" fontWeight="bold">{ann.label}</text>
              {ann.sublabel && <text x={ann.to[0]} y={ann.to[1] - 6 + 10} textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="6.5" fontFamily="monospace">{ann.sublabel}</text>}
            </motion.g>
          ))}
        </svg>
      </div>
    </div>
  )
}

// 5.3 Submission to Approval flow diagram
export function SubmissionFlowIllustration() {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.2 })
  const nodes = [
    { label: 'Database Lock', icon: '🔒', color: '#22d3c8', x: 50 },
    { label: 'eCTD Package', icon: '📦', color: '#6366f1', x: 175 },
    { label: 'Gateway Upload', icon: '⬆', color: '#8b5cf6', x: 300 },
    { label: 'FDA / EMA Review', icon: '⚖', color: '#f59e0b', x: 425 },
    { label: 'Approval', icon: '✅', color: '#10b981', x: 490 },
  ]

  return (
    <div ref={ref} className="rounded-2xl border border-white/[0.08] bg-lab-card overflow-hidden">
      <div className="px-5 py-3 border-b border-white/[0.06] flex items-center gap-2">
        <div className="flex gap-1.5"><div className="w-3 h-3 rounded-full bg-fail/50"/><div className="w-3 h-3 rounded-full bg-caution/50"/><div className="w-3 h-3 rounded-full bg-pass/50"/></div>
        <span className="text-xs font-mono text-white/30 ml-2">Submission → Approval Journey</span>
      </div>
      <div className="p-6">
        <svg viewBox="0 0 560 160" className="w-full h-auto" aria-label="Submission to approval flow">
          {/* Timeline rail */}
          <motion.line x1="70" y1="80" x2="510" y2="80" stroke="rgba(255,255,255,0.08)" strokeWidth="2"
            initial={{ scaleX: 0 }} animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
            style={{ transformOrigin: 'left' }} transition={{ duration: 0.8, delay: 0.2 }} />
          <motion.line x1="70" y1="80" x2="510" y2="80"
            stroke="url(#submitGrad)" strokeWidth="2"
            initial={{ pathLength: 0 }} animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{ duration: 1.2, delay: 0.3 }} />
          <defs>
            <linearGradient id="submitGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#22d3c8"/>
              <stop offset="100%" stopColor="#10b981"/>
            </linearGradient>
          </defs>

          {/* Duration labels */}
          {[
            { x: 112, label: 'Prep' },
            { x: 237, label: '60-day check' },
            { x: 362, label: '6–12 months review' },
            { x: 457, label: 'Decision' },
          ].map(d => (
            <text key={d.x} x={d.x} y="100" textAnchor="middle" fill="rgba(255,255,255,0.2)" fontSize="7" fontFamily="monospace">{d.label}</text>
          ))}

          {/* Nodes */}
          {nodes.map((n, i) => (
            <motion.g key={n.label}
              initial={{ opacity: 0, scale: 0 }}
              animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
              style={{ transformOrigin: `${n.x + 30}px 80px` }}
              transition={{ delay: i * 0.15 + 0.4, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}>
              <circle cx={n.x + 30} cy="80" r="20"
                fill={`${n.color}20`} stroke={n.color} strokeWidth="1.5" />
              <text x={n.x + 30} y="84" textAnchor="middle" fontSize="14">{n.icon}</text>
              <text x={n.x + 30} y="118" textAnchor="middle" fill={n.color} fontSize="7.5" fontFamily="monospace" fontWeight="bold">{n.label.split(' ').slice(0, 2).join(' ')}</text>
            </motion.g>
          ))}

          {/* Glow on final node */}
          <motion.circle cx="520" cy="80" r="24"
            fill="none" stroke="#10b981" strokeWidth="2" opacity="0"
            animate={inView ? { opacity: [0, 0.6, 0], r: [20, 36, 20] } : {}}
            transition={{ delay: 1.5, duration: 2, repeat: Infinity, repeatDelay: 2 }} />
        </svg>
      </div>
    </div>
  )
}
