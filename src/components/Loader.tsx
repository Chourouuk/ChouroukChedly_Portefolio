import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const lines = ['establishing secure channel', 'verifying certificates', 'loading infrastructure map', 'access granted']

export default function Loader({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0)
  const [show, setShow] = useState(true)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShow(false)
      onDone()
      return
    }
    const timers = lines.map((_, i) => setTimeout(() => setStep(i + 1), 260 + i * 280))
    const end = setTimeout(() => setShow(false), 260 + lines.length * 280 + 250)
    return () => {
      timers.forEach(clearTimeout)
      clearTimeout(end)
    }
  }, [onDone])

  return (
    <AnimatePresence onExitComplete={onDone}>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink"
          exit={{ opacity: 0, filter: 'blur(8px)' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          role="status"
          aria-label="Loading portfolio"
        >
          <div className="w-[min(340px,80vw)]">
            <div className="mb-6 flex items-center gap-3">
              <svg width="28" height="28" viewBox="0 0 64 64" aria-hidden>
                <path d="M32 9 L51 16 V31 C51 43 42.5 51 32 55 C21.5 51 13 43 13 31 V16 Z" fill="none" stroke="#00E5FF" strokeWidth="3" />
              </svg>
              <span className="font-display text-sm tracking-[0.3em] text-snow/90">C · C</span>
            </div>
            <div className="space-y-1.5 font-mono text-[11px] text-mute">
              {lines.map((l, i) => (
                <div key={l} className={`flex justify-between transition-opacity duration-300 ${step > i ? 'opacity-100' : 'opacity-0'}`}>
                  <span>&gt; {l}</span>
                  <span className={i === lines.length - 1 ? 'text-cyan' : 'text-snow/60'}>{i === lines.length - 1 ? 'OK' : 'done'}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 h-px w-full overflow-hidden bg-white/10">
              <motion.div className="h-full bg-gradient-to-r from-cyan via-azure to-violet" initial={{ width: '0%' }} animate={{ width: `${(step / lines.length) * 100}%` }} transition={{ duration: 0.35 }} />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
