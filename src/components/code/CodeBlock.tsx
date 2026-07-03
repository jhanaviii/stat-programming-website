import { motion } from 'framer-motion'
import { useInView } from '../../hooks/useInView'

interface CodeBlockProps {
  code: string
  title?: string
  language?: string
}

function highlightSAS(code: string): string {
  const keywords = ['DATA', 'SET', 'RUN', 'QUIT', 'IF', 'THEN', 'ELSE', 'DO', 'END', 'WHERE', 'BY', 'MERGE', 'PUT', 'FORMAT', 'LABEL', 'LENGTH', 'RETAIN', 'KEEP', 'DROP', 'RENAME', 'ARRAY', 'OUTPUT', 'CALL']
  const procs = ['PROC', 'FREQ', 'MEANS', 'SQL', 'REPORT', 'SORT', 'PRINT', 'CONTENTS', 'COMPARE', 'TRANSPOSE', 'FORMAT', 'IMPORT', 'EXPORT', 'LOGISTIC', 'REG', 'MIXED', 'UNIVARIATE', 'LIFETEST', 'PHREG']

  let result = code
    // Comments
    .replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="sas-comment">$1</span>')
    // Strings
    .replace(/('[^']*')/g, '<span class="sas-string">$1</span>')
    // Numbers
    .replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="sas-number">$1</span>')

  keywords.forEach(kw => {
    result = result.replace(new RegExp(`\\b(${kw})\\b`, 'g'), '<span class="sas-keyword">$1</span>')
  })
  procs.forEach(p => {
    result = result.replace(new RegExp(`\\b(${p})\\b`, 'g'), '<span class="sas-proc">$1</span>')
  })

  return result
}

export function CodeBlock({ code, title, language = 'SAS' }: CodeBlockProps) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.15 })

  const lines = code.split('\n')

  return (
    <motion.div
      ref={ref}
      className="rounded-2xl overflow-hidden border border-white/[0.08] bg-[#0d1117]"
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Window chrome */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06] bg-white/[0.02]">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-fail/60" />
          <div className="w-3 h-3 rounded-full bg-caution/60" />
          <div className="w-3 h-3 rounded-full bg-pass/60" />
        </div>
        {title && (
          <span className="ml-3 text-xs font-mono text-white/30">{title}</span>
        )}
        <span className="ml-auto text-xs font-mono text-white/20 uppercase tracking-wider">{language}</span>
      </div>

      {/* Code lines */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm font-mono leading-relaxed">
          <tbody>
            {lines.map((line, i) => (
              <tr key={i} className="hover:bg-white/[0.02]">
                <td className="pl-4 pr-3 py-0 text-right text-white/15 select-none w-10 align-top pt-0.5">
                  {i + 1}
                </td>
                <td
                  className="pl-2 pr-6 py-0 text-white/75 whitespace-pre"
                  dangerouslySetInnerHTML={{ __html: highlightSAS(line) }}
                />
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  )
}
