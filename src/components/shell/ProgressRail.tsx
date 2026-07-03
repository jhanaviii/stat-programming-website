import { motion } from 'framer-motion'
import { useScrollProgress } from '../../hooks/useScrollProgress'

const stages = [
  { id: 'capture',    label: 'Captured',     anchor: '#section-01', color: '#22d3c8', num: '01' },
  { id: 'standardize', label: 'Standardized', anchor: '#section-02', color: '#6366f1', num: '02' },
  { id: 'program',   label: 'Programmed',   anchor: '#section-03', color: '#8b5cf6', num: '03' },
  { id: 'validate',  label: 'Validated',    anchor: '#section-04', color: '#f59e0b', num: '04' },
  { id: 'submit',    label: 'Submitted',    anchor: '#section-05', color: '#10b981', num: '05' },
]

export function ProgressRail() {
  const progress = useScrollProgress()

  const activeIndex = Math.min(Math.floor(progress * 5.5), 4)

  return (
    <nav
      className="fixed left-0 top-0 h-full w-16 z-50 hidden lg:flex flex-col items-center py-24 pointer-events-none"
      aria-label="Journey progress"
    >
      {/* Data vein line */}
      <div className="relative flex flex-col items-center h-full w-px">
        <div className="absolute inset-0 bg-white/[0.06] w-px" />
        <motion.div
          className="absolute top-0 left-0 w-px bg-gradient-to-b from-stage-capture to-stage-submit origin-top"
          style={{ height: `${progress * 100}%` }}
        />

        {/* Stage nodes */}
        <div className="absolute inset-0 flex flex-col justify-between py-0">
          {stages.map((stage, i) => {
            const isActive = i <= activeIndex
            return (
              <a
                key={stage.id}
                href={stage.anchor}
                className="pointer-events-auto flex items-center group"
                style={{ marginLeft: '-30px' }}
              >
                <motion.div
                  className="relative w-3 h-3 rounded-full border transition-all duration-300"
                  style={{
                    borderColor: isActive ? stage.color : 'rgba(255,255,255,0.15)',
                    backgroundColor: isActive ? stage.color : 'transparent',
                    boxShadow: isActive ? `0 0 8px ${stage.color}60` : 'none',
                  }}
                />
                <span
                  className="ml-3 text-xs font-mono opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap"
                  style={{ color: isActive ? stage.color : 'rgba(255,255,255,0.4)' }}
                >
                  {stage.num} {stage.label}
                </span>
              </a>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
