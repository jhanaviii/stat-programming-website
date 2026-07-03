import { motion } from 'framer-motion'
import { useInView } from '../../hooks/useInView'
import { resources } from '../../content/resources'

function ResourceCard({ link }: { link: typeof resources.standards[0] }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col p-4 rounded-xl border border-white/[0.06] bg-lab-card hover:border-signal/30 hover:bg-signal/[0.04] transition-all duration-200"
    >
      <div className="flex items-start justify-between mb-2">
        <span className="font-display font-semibold text-sm text-white group-hover:text-signal transition-colors">
          {link.name}
        </span>
        {link.recommended && (
          <span className="text-xs font-mono text-signal/60 bg-signal/10 border border-signal/20 px-1.5 py-0.5 rounded ml-2 flex-shrink-0">
            rec.
          </span>
        )}
      </div>
      <p className="text-xs text-white/40 leading-relaxed">{link.description}</p>
      <span className="mt-3 text-xs font-mono text-white/20 group-hover:text-signal/50 transition-colors">
        {link.url === '#' ? 'Internal' : '↗ ' + new URL(link.url).hostname}
      </span>
    </a>
  )
}

const stageRecap = [
  { num: '01', stage: 'Captured', desc: 'The clinical trial world, stakeholders, protocol, CRF/CDASH/EDC', color: '#22d3c8' },
  { num: '02', stage: 'Standardized', desc: 'CDISC pipeline: CDASH → SDTM → ADaM → TFLs', color: '#6366f1' },
  { num: '03', stage: 'Programmed', desc: 'SAS, the four PROCs, GPP, and macro reuse', color: '#8b5cf6' },
  { num: '04', stage: 'Validated', desc: 'Independent programming, risk matrix, QA standards', color: '#f59e0b' },
  { num: '05', stage: 'Submitted', desc: 'eCTD, Define-XML, submission process, approval timeline', color: '#10b981' },
]

export function SiteFooter() {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.1 })

  return (
    <footer id="footer" ref={ref} className="bg-lab border-t border-white/[0.06]">
      <div className="px-8 lg:px-24 py-20">
        <div className="max-w-5xl mx-auto">
          {/* What you now know */}
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-mono text-xs text-white/30 uppercase tracking-widest mb-8">What you now know</p>
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
              {stageRecap.map((stage, i) => (
                <motion.div
                  key={stage.num}
                  className="flex flex-col"
                  initial={{ opacity: 0, y: 8 }}
                  animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: stage.color }} />
                    <span className="font-mono text-xs" style={{ color: stage.color }}>{stage.num}</span>
                  </div>
                  <span className="font-display font-semibold text-sm text-white mb-1">{stage.stage}</span>
                  <p className="text-xs text-white/35 leading-relaxed">{stage.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Resources */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <p className="font-mono text-xs text-white/30 uppercase tracking-widest mb-8">Continue the journey</p>

            <div className="space-y-8">
              {/* Standards */}
              <div>
                <p className="text-xs font-mono text-signal/50 uppercase tracking-wider mb-3">Standards</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {resources.standards.map(r => <ResourceCard key={r.name} link={r} />)}
                </div>
              </div>

              {/* Regulatory */}
              <div>
                <p className="text-xs font-mono text-signal/50 uppercase tracking-wider mb-3">Regulatory</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {resources.regulatory.map(r => <ResourceCard key={r.name} link={r} />)}
                </div>
              </div>

              {/* Learning */}
              <div>
                <p className="text-xs font-mono text-signal/50 uppercase tracking-wider mb-3">Learning</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {resources.learning.map(r => <ResourceCard key={r.name} link={r} />)}
                </div>
              </div>

              {/* Tools */}
              <div>
                <p className="text-xs font-mono text-signal/50 uppercase tracking-wider mb-3">Tools</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {resources.tools.map(r => <ResourceCard key={r.name} link={r} />)}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bottom bar */}
          <div className="mt-16 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="font-display font-semibold text-white text-sm">The SAS &amp; CDISC Programmer's Guide</p>
              <p className="text-xs text-white/30 mt-1">Statistical programming in clinical trials — from raw data to regulatory submission</p>
            </div>
            <div className="text-xs font-mono text-white/20">
              CDISC · FDA · ICH · GCP · ALCOA
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
