import { motion } from 'framer-motion'
import { useInView } from '../../../hooks/useInView'

// 3.1 Why SAS — LEGO Factory schematic
export function LegoFactoryIllustration() {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.2 })
  const bricks = [
    { label: 'PROC FREQ', color: '#22d3c8', x: 60, delay: 0 },
    { label: 'PROC MEANS', color: '#6366f1', x: 180, delay: 0.1 },
    { label: 'PROC SQL', color: '#8b5cf6', x: 300, delay: 0.2 },
    { label: 'PROC REPORT', color: '#f59e0b', x: 420, delay: 0.3 },
  ]

  return (
    <div ref={ref} className="rounded-2xl border border-white/[0.08] bg-lab-card overflow-hidden">
      <div className="px-5 py-3 border-b border-white/[0.06] flex items-center gap-2">
        <div className="flex gap-1.5"><div className="w-3 h-3 rounded-full bg-fail/50"/><div className="w-3 h-3 rounded-full bg-caution/50"/><div className="w-3 h-3 rounded-full bg-pass/50"/></div>
        <span className="text-xs font-mono text-white/30 ml-2">The Validated LEGO Factory</span>
      </div>
      <div className="p-6">
        <svg viewBox="0 0 560 220" className="w-full h-auto" aria-label="SAS LEGO Factory diagram">
          {/* Conveyor belt */}
          <motion.rect x="20" y="150" width="520" height="12" rx="6" fill="rgba(255,255,255,0.06)"
            initial={{ scaleX: 0 }} animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
            style={{ transformOrigin: 'left' }} transition={{ duration: 0.8, delay: 0.5 }} />

          {/* Belt stripes */}
          {[0,1,2,3,4,5,6,7,8].map(i => (
            <motion.rect key={i} x={40 + i*60} y="150" width="20" height="12" rx="3" fill="rgba(255,255,255,0.04)"
              initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: 0.8 + i * 0.04 }} />
          ))}

          {/* PROC Bricks */}
          {bricks.map((b) => (
            <motion.g key={b.label}
              initial={{ opacity: 0, y: -20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
              transition={{ delay: b.delay + 0.3, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
              {/* Brick body */}
              <rect x={b.x} y="90" width="100" height="55" rx="8" fill={`${b.color}20`} stroke={b.color} strokeWidth="1.5" />
              {/* Studs */}
              <circle cx={b.x + 30} cy="88" r="6" fill={`${b.color}30`} stroke={b.color} strokeWidth="1" />
              <circle cx={b.x + 70} cy="88" r="6" fill={`${b.color}30`} stroke={b.color} strokeWidth="1" />
              <text x={b.x + 50} y="117" textAnchor="middle" fill={b.color} fontSize="9" fontFamily="monospace" fontWeight="bold">
                {b.label.split(' ')[0]}
              </text>
              <text x={b.x + 50} y="130" textAnchor="middle" fill={b.color} fontSize="9" fontFamily="monospace">
                {b.label.split(' ')[1]}
              </text>
            </motion.g>
          ))}

          {/* Arrow → output */}
          <motion.path d="M540 120 L555 120" stroke="#10b981" strokeWidth="2" strokeDasharray="4 2"
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : { opacity: 0 }} transition={{ delay: 1 }} />

          {/* XPT container */}
          <motion.g initial={{ opacity: 0, x: 10 }} animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 10 }} transition={{ delay: 1.1 }}>
            <rect x="510" y="95" width="42" height="50" rx="6" fill="rgba(16,185,129,0.15)" stroke="#10b981" strokeWidth="1.5"/>
            <text x="531" y="118" textAnchor="middle" fill="#10b981" fontSize="8" fontFamily="monospace" fontWeight="bold">.xpt</text>
            <text x="531" y="130" textAnchor="middle" fill="#10b981" fontSize="7" fontFamily="monospace">FDA</text>
            <text x="531" y="140" textAnchor="middle" fill="#10b981" fontSize="7" fontFamily="monospace">ready</text>
          </motion.g>

          {/* Labels */}
          <text x="280" y="185" textAnchor="middle" fill="rgba(255,255,255,0.2)" fontSize="9" fontFamily="monospace">Validated PROCs — snap-fit building blocks for analyses</text>
        </svg>
      </div>
    </div>
  )
}

// 3.2 The Four Tools workbench
export function FourToolsIllustration() {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.2 })
  const tools = [
    { name: 'PROC FREQ', icon: '⊞', desc: 'Counter', color: '#22d3c8', sub: 'Tally categories' },
    { name: 'PROC MEANS', icon: '⚖', desc: 'Averager', color: '#6366f1', sub: 'Summarise values' },
    { name: 'PROC SQL', icon: '⟷', desc: 'Combiner', color: '#8b5cf6', sub: 'Join datasets' },
    { name: 'PROC REPORT', icon: '▦', desc: 'Publisher', color: '#f59e0b', sub: 'Format outputs' },
  ]

  return (
    <div ref={ref} className="rounded-2xl border border-white/[0.08] bg-lab-card overflow-hidden">
      <div className="px-5 py-3 border-b border-white/[0.06] flex items-center gap-2">
        <div className="flex gap-1.5"><div className="w-3 h-3 rounded-full bg-fail/50"/><div className="w-3 h-3 rounded-full bg-caution/50"/><div className="w-3 h-3 rounded-full bg-pass/50"/></div>
        <span className="text-xs font-mono text-white/30 ml-2">The Four Tools — 80–90% of daily tasks</span>
      </div>
      <div className="p-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
        {tools.map((t, i) => (
          <motion.div key={t.name}
            className="flex flex-col items-center text-center p-4 rounded-xl border"
            style={{ borderColor: `${t.color}25`, backgroundColor: `${t.color}08` }}
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            whileHover={{ y: -3, borderColor: `${t.color}60` }}>
            <span className="text-3xl mb-2" style={{ color: t.color }}>{t.icon}</span>
            <code className="font-mono text-xs font-bold mb-1" style={{ color: t.color }}>{t.name}</code>
            <span className="text-sm font-semibold text-white mb-1">{t.desc}</span>
            <span className="text-xs text-white/35">{t.sub}</span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

// 3.3 Code Recipe Pipeline
export function RecipePipelineIllustration() {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.2 })
  const steps = [
    { name: 'Header', icon: '📋', color: '#22d3c8', desc: 'Nutrition label' },
    { name: 'Data Prep', icon: '🔪', color: '#6366f1', desc: 'Prep work' },
    { name: 'Analysis', icon: '🍳', color: '#8b5cf6', desc: 'Cooking' },
    { name: 'Output', icon: '🍽', color: '#10b981', desc: 'Plating' },
  ]

  return (
    <div ref={ref} className="rounded-2xl border border-white/[0.08] bg-lab-card overflow-hidden">
      <div className="px-5 py-3 border-b border-white/[0.06] flex items-center gap-2">
        <div className="flex gap-1.5"><div className="w-3 h-3 rounded-full bg-fail/50"/><div className="w-3 h-3 rounded-full bg-caution/50"/><div className="w-3 h-3 rounded-full bg-pass/50"/></div>
        <span className="text-xs font-mono text-white/30 ml-2">Code Structure — the Recipe</span>
      </div>
      <div className="p-6">
        <svg viewBox="0 0 560 120" className="w-full h-auto" aria-label="SAS code structure pipeline">
          {/* Connecting arrows */}
          {[0,1,2].map(i => (
            <motion.path key={i} d={`M${140 + i*130} 60 L${160 + i*130} 60`}
              stroke="rgba(255,255,255,0.2)" strokeWidth="2" markerEnd="url(#arr)"
              initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: 0.5 + i * 0.15 }} />
          ))}
          <defs>
            <marker id="arr" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="rgba(255,255,255,0.2)" />
            </marker>
          </defs>

          {/* Steps */}
          {steps.map((s, i) => (
            <motion.g key={s.name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ delay: i * 0.15 + 0.2, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
              <rect x={20 + i*130} y="25" width="110" height="70" rx="12"
                fill={`${s.color}15`} stroke={s.color} strokeWidth="1.5" />
              <text x={75 + i*130} y="52" textAnchor="middle" fontSize="18">{s.icon}</text>
              <text x={75 + i*130} y="72" textAnchor="middle" fill={s.color} fontSize="10" fontFamily="monospace" fontWeight="bold">{s.name}</text>
              <text x={75 + i*130} y="84" textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="8" fontFamily="monospace">{s.desc}</text>
            </motion.g>
          ))}
        </svg>
      </div>
    </div>
  )
}

// 3.4 GPP Before/After visual banner
export function GPPPrinciplesIllustration() {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.2 })
  const principles = [
    { name: 'Readability', icon: '👁', color: '#22d3c8' },
    { name: 'Traceability', icon: '🔗', color: '#6366f1' },
    { name: 'Robustness', icon: '🛡', color: '#8b5cf6' },
    { name: 'Efficiency', icon: '⚡', color: '#f59e0b' },
  ]

  return (
    <div ref={ref} className="rounded-2xl border border-white/[0.08] bg-lab-card overflow-hidden">
      <div className="px-5 py-3 border-b border-white/[0.06] flex items-center gap-2">
        <div className="flex gap-1.5"><div className="w-3 h-3 rounded-full bg-fail/50"/><div className="w-3 h-3 rounded-full bg-caution/50"/><div className="w-3 h-3 rounded-full bg-pass/50"/></div>
        <span className="text-xs font-mono text-white/30 ml-2">GPP — Food Safety Standards for Code</span>
      </div>
      <div className="p-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
        {principles.map((p, i) => (
          <motion.div key={p.name}
            className="flex flex-col items-center text-center p-4 rounded-xl border"
            style={{ borderColor: `${p.color}25`, backgroundColor: `${p.color}08` }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ delay: i * 0.1 }}>
            <span className="text-2xl mb-2">{p.icon}</span>
            <span className="text-sm font-semibold" style={{ color: p.color }}>{p.name}</span>
            <div className="mt-2 flex gap-1">
              <div className="w-8 h-1.5 rounded bg-fail/50" />
              <span className="text-white/20 text-xs">→</span>
              <div className="w-8 h-1.5 rounded bg-pass/50" />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
