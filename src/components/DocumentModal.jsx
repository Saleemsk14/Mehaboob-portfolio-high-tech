import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Maximize2, Minimize2, Download } from 'lucide-react'

/**
 * Reusable image viewer modal with Close, View Full Size, and Download controls.
 */
export default function DocumentModal({ item, onClose, missingHintPrefix = 'Certificate image' }) {
  const [isFullSize, setIsFullSize] = useState(false)
  const [imageMissing, setImageMissing] = useState(false)

  useEffect(() => {
    setIsFullSize(false)
    setImageMissing(false)
  }, [item])

  useEffect(() => {
    if (!item) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [item, onClose])

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md"
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full rounded-2xl border border-sky-400/20 bg-[#061024] shadow-[0_24px_70px_rgba(0,0,0,0.85)] overflow-hidden transition-all duration-200 ${
              isFullSize ? 'max-w-5xl' : 'max-w-2xl'
            }`}
          >
            <div className="px-5 py-3.5 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 bg-[#040b1a]">
              <div className="min-w-0">
                <div className="font-mono text-[11px] text-sky-300 uppercase tracking-wider">
                  {item.issuer}
                </div>
                <h3 className="font-grotesk font-bold text-sm sm:text-base text-white truncate">
                  {item.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                {!imageMissing && (
                  <>
                    <button
                      type="button"
                      onClick={() => setIsFullSize((prev) => !prev)}
                      className="px-3 py-1.5 rounded-lg border border-sky-400/25 bg-sky-950/40 hover:border-cyan/55 hover:text-cyan text-slate-200 font-mono text-xs inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      {isFullSize ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                      <span>{isFullSize ? 'Fit View' : 'View Full Size'}</span>
                    </button>

                    <a
                      href={item.imageSrc}
                      download={item.downloadName}
                      className="px-3 py-1.5 rounded-lg border border-cyan/35 bg-cyan/15 hover:bg-cyan/25 text-cyan font-mono text-xs inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download</span>
                    </a>
                  </>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="px-3 py-1.5 rounded-lg border border-white/15 bg-white/5 hover:bg-white/15 text-slate-200 hover:text-white font-mono text-xs inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Close</span>
                </button>
              </div>
            </div>

            <div className="p-4 sm:p-6 bg-[#020714] flex items-center justify-center min-h-[260px] max-h-[80vh] overflow-auto">
              {!imageMissing ? (
                <img
                  src={item.imageSrc}
                  alt={`${item.title}`}
                  onError={() => setImageMissing(true)}
                  className={`rounded-xl border border-white/10 object-contain transition-all ${
                    isFullSize ? 'w-full h-auto max-h-none' : 'max-h-[62vh] w-auto'
                  }`}
                />
              ) : (
                <div className="py-10 px-6 text-center space-y-2 max-w-md">
                  <div className="font-grotesk font-semibold text-base text-white">
                    {missingHintPrefix} not uploaded yet
                  </div>
                  <p className="font-mono text-xs text-slate-400 leading-relaxed">
                    Add your image file at{' '}
                    <span className="text-cyan">public{item.imageSrc}</span> to display, zoom, and download it here.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
