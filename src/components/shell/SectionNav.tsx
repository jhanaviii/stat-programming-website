import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

const navItems = [
  { label: 'World', anchor: '#section-01' },
  { label: 'Transform', anchor: '#section-02' },
  { label: 'Program', anchor: '#section-03' },
  { label: 'Validate', anchor: '#section-04' },
  { label: 'Submit', anchor: '#section-05' },
]

export function SectionNav() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handler = () => setVisible(window.scrollY > window.innerHeight * 0.8)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-40 flex justify-center py-3 pointer-events-none"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : -10 }}
      transition={{ duration: 0.3 }}
    >
      <div className="pointer-events-auto flex gap-1 bg-lab-mid/80 backdrop-blur-md border border-white/[0.08] rounded-full px-3 py-1.5">
        {navItems.map((item) => (
          <a
            key={item.anchor}
            href={item.anchor}
            className="text-xs font-mono text-white/40 hover:text-signal px-3 py-1 rounded-full hover:bg-signal/10 transition-colors"
          >
            {item.label}
          </a>
        ))}
      </div>
    </motion.nav>
  )
}
