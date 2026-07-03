import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from '../../hooks/useInView'

interface FramedImageProps {
  src: string
  alt: string
  caption?: string
  stageLabel?: string
  className?: string
  delay?: number
}

export function FramedImage({ src, alt, caption, stageLabel, className = '', delay = 0 }: FramedImageProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.1 })

  return (
    <>
      <motion.div
        ref={ref}
        className={`group relative rounded-2xl overflow-hidden border border-white/[0.08] bg-lab-card cursor-zoom-in ${className}`}
        initial={{ opacity: 0, y: 16 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={{ delay, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        onClick={() => setLightboxOpen(true)}
        whileHover={{ borderColor: 'rgba(34,211,200,0.3)' }}
      >
        {/* Stage label */}
        {stageLabel && (
          <div className="absolute top-3 left-3 z-10 font-mono text-xs text-signal/70 bg-lab/80 backdrop-blur-sm px-2 py-1 rounded-lg border border-signal/20">
            {stageLabel}
          </div>
        )}

        {/* Expand hint */}
        <div className="absolute top-3 right-3 z-10 w-7 h-7 rounded-lg bg-lab/70 backdrop-blur-sm border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <span className="text-white/60 text-xs">⤢</span>
        </div>

        {/* Image */}
        <img
          src={src}
          alt={alt}
          className="w-full h-auto object-contain"
          loading="lazy"
        />

        {/* Caption bar */}
        {caption && (
          <div className="px-4 py-3 border-t border-white/[0.06] bg-lab-card/80">
            <p className="text-xs text-white/40 leading-relaxed">{caption}</p>
          </div>
        )}
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 lg:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxOpen(false)}
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/85 backdrop-blur-md" />

            {/* Image container */}
            <motion.div
              className="relative z-10 max-w-5xl w-full max-h-[90vh] flex flex-col rounded-2xl overflow-hidden border border-white/10 bg-lab-card shadow-2xl"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={e => e.stopPropagation()}
            >
              {/* Top bar */}
              <div className="flex items-center justify-between px-5 py-3 border-b border-white/[0.06] bg-white/[0.02] flex-shrink-0">
                <div className="flex items-center gap-3">
                  {stageLabel && (
                    <span className="font-mono text-xs text-signal/60">{stageLabel}</span>
                  )}
                  {caption && (
                    <span className="text-xs text-white/40">{caption}</span>
                  )}
                </div>
                <button
                  onClick={() => setLightboxOpen(false)}
                  className="w-7 h-7 rounded-lg bg-white/[0.06] hover:bg-white/10 flex items-center justify-center text-white/40 hover:text-white transition-colors"
                  aria-label="Close"
                >
                  ✕
                </button>
              </div>

              {/* Full image */}
              <div className="overflow-auto flex-1 flex items-center justify-center p-4">
                <img
                  src={src}
                  alt={alt}
                  className="max-w-full max-h-[75vh] object-contain rounded-lg"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
