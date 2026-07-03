import { motion } from 'framer-motion'
import { useInView } from '../../hooks/useInView'

interface Column {
  key: string
  label: string
  mono?: boolean
}

interface DefinitionTableProps {
  columns: Column[]
  rows: Record<string, string>[]
  light?: boolean
}

export function DefinitionTable({ columns, rows, light }: DefinitionTableProps) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.1 })

  return (
    <div ref={ref} className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                className={`text-left py-3 px-4 text-xs font-mono uppercase tracking-wider border-b ${
                  light
                    ? 'text-stone-500 border-stone-200'
                    : 'text-white/30 border-white/[0.06]'
                }`}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <motion.tr
              key={i}
              className={`border-b transition-colors ${
                light
                  ? 'border-stone-100 hover:bg-stone-50'
                  : 'border-white/[0.04] hover:bg-white/[0.02]'
              }`}
              initial={{ opacity: 0, x: -8 }}
              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -8 }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
            >
              {columns.map((col, ci) => (
                <td
                  key={col.key}
                  className={`py-3.5 px-4 align-top text-sm leading-relaxed ${
                    ci === 0
                      ? col.mono
                        ? 'font-mono text-signal'
                        : `font-medium ${light ? 'text-stone-800' : 'text-white'}`
                      : light
                        ? 'text-stone-600'
                        : 'text-white/60'
                  }`}
                >
                  {col.mono && ci === 0 ? (
                    <code className="mono-token">{row[col.key]}</code>
                  ) : (
                    row[col.key]
                  )}
                </td>
              ))}
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
