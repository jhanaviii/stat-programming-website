import { motion } from 'framer-motion'

type DataPointState = 'dot' | 'cube' | 'code' | 'check' | 'packet'

const stateMap: Record<DataPointState, { symbol: string; color: string }> = {
  dot: { symbol: '◉', color: '#22d3c8' },
  cube: { symbol: '⬡', color: '#6366f1' },
  code: { symbol: '⟨⟩', color: '#8b5cf6' },
  check: { symbol: '✓', color: '#f59e0b' },
  packet: { symbol: '▲', color: '#10b981' },
}

interface DataPointProps {
  state?: DataPointState
  size?: number
  animate?: boolean
}

export function DataPoint({ state = 'dot', size = 40, animate = true }: DataPointProps) {
  const { symbol, color } = stateMap[state]

  return (
    <motion.div
      className="inline-flex items-center justify-center font-mono select-none"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.5,
        color,
        textShadow: `0 0 ${size * 0.4}px ${color}80`,
      }}
      animate={animate ? {
        textShadow: [
          `0 0 ${size * 0.4}px ${color}40`,
          `0 0 ${size * 0.8}px ${color}80`,
          `0 0 ${size * 0.4}px ${color}40`,
        ],
      } : {}}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
    >
      {symbol}
    </motion.div>
  )
}
