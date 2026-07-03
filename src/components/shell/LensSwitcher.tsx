import { motion } from 'framer-motion'
import { useLens } from '../../providers/LensProvider'
import type { LensId } from '../../content/lenses'
import { lensLabels } from '../../content/lenses'

const lensOrder: LensId[] = ['plain', 'cs', 'lifesci', 'business']

const lensColors: Record<LensId, string> = {
  plain: '#94a3b8',
  cs: '#22d3c8',
  lifesci: '#6366f1',
  business: '#f59e0b',
}

export function LensSwitcher() {
  const { lens, setLens } = useLens()

  return (
    <motion.div
      className="fixed bottom-6 right-6 z-50 flex flex-col gap-1.5 items-end"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1, duration: 0.5 }}
    >
      <p className="text-xs text-white/30 font-mono mb-1 mr-1">perspective</p>
      <div className="flex flex-col gap-1 bg-lab-mid/90 backdrop-blur-sm border border-white/[0.08] rounded-xl p-2">
        {lensOrder.map((id) => {
          const active = id === lens
          return (
            <motion.button
              key={id}
              onClick={() => setLens(id)}
              className="relative text-xs font-mono px-3 py-1.5 rounded-lg text-left transition-colors"
              style={{
                color: active ? lensColors[id] : 'rgba(255,255,255,0.35)',
                backgroundColor: active ? `${lensColors[id]}15` : 'transparent',
              }}
              whileHover={{ color: lensColors[id] }}
              whileTap={{ scale: 0.97 }}
            >
              {active && (
                <motion.div
                  layoutId="lens-indicator"
                  className="absolute inset-0 rounded-lg"
                  style={{ backgroundColor: `${lensColors[id]}15`, border: `1px solid ${lensColors[id]}30` }}
                />
              )}
              <span className="relative">{lensLabels[id]}</span>
            </motion.button>
          )
        })}
      </div>
    </motion.div>
  )
}
