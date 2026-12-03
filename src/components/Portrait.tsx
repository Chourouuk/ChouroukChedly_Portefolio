import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from 'framer-motion'
import { useReducedMotion } from '../lib/hooks'

/**
 * "5D" portrait: mouse-driven 3D tilt + 5 depth layers
 * (aura → orbit rings → holographic frame → cut-out portrait popping out of the frame → floating badges),
 * a light glare that follows the pointer and a slow holographic scan.
 * On touch devices / without a mouse it floats on its own.
 */

const badges = [
  { t: 'SIEM · Wazuh', s: 'SOC', x: '-8%', y: '22%', z: 120, c: '#00E5FF' },
  { t: 'AWS · Kubernetes', s: 'CLOUD', x: '70%', y: '12%', z: 150, c: '#477BFF' },
  { t: 'CTF · 2nd place', s: 'ACHIEVEMENT', x: '74%', y: '58%', z: 130, c: '#8067FF' },
  { t: 'Jenkins · Trivy', s: 'DEVSECOPS', x: '-12%', y: '68%', z: 160, c: '#7CF3FF' },
]

function Layer({ z, children, className = '', mx, my, k = 0 }: { z: number; children: React.ReactNode; className?: string; mx: MotionValue<number>; my: MotionValue<number>; k?: number }) {
  // extra parallax shift in addition to the real translateZ, for a stronger depth illusion
  const x = useTransform(mx, (v) => v * k)
  const y = useTransform(my, (v) => v * k)
  return (
    <motion.div className={`absolute inset-0 ${className}`} style={{ z, x, y, transformStyle: 'preserve-3d' }}>
      {children}
    </motion.div>
  )
}

export default function Portrait() {
  const box = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 120, damping: 16 })
  const sy = useSpring(my, { stiffness: 120, damping: 16 })
  const rotY = useTransform(sx, [-0.5, 0.5], [-16, 16])
  const rotX = useTransform(sy, [-0.5, 0.5], [12, -12])
  const glare = useTransform([sx, sy], ([x, y]: number[]) => `radial-gradient(420px circle at ${(x + 0.5) * 100}% ${(y + 0.5) * 100}%, rgba(124,243,255,0.22), transparent 55%)`)
  const hovering = useRef(false)

  // idle float when there is no mouse interaction (touch screens, or mouse elsewhere)
  useEffect(() => {
    if (reduced) return
    let raf = 0
    const t0 = performance.now()
    const loop = (now: number) => {
      if (!hovering.current) {
        const t = (now - t0) / 1000
        mx.set(Math.sin(t * 0.55) * 0.22)
        my.set(Math.cos(t * 0.42) * 0.16)
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [mx, my, reduced])

  return (
    <div
      ref={box}
      className="relative mx-auto w-full max-w-[460px] select-none pt-[12%]"
      style={{ perspective: 1100 }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return
        hovering.current = true
        const r = box.current!.getBoundingClientRect()
        mx.set((e.clientX - r.left) / r.width - 0.5)
        my.set((e.clientY - r.top) / r.height - 0.5)
      }}
      onPointerLeave={() => (hovering.current = false)}
    >
      {/* aura, kept 2D so it never shows hard edges */}
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-[45%] h-[120%] w-[140%] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(71,123,255,0.28),rgba(128,103,255,0.1)_55%,transparent)]" />
      <motion.div className="relative aspect-[4/5] w-full" style={{ rotateX: rotX, rotateY: rotY, transformStyle: 'preserve-3d' }}>
        {/* L2 — orbit rings */}
        <Layer z={-70} mx={sx} my={sy} k={-10}>
          <svg viewBox="0 0 400 500" className="absolute inset-[-8%] h-[116%] w-[116%] overflow-visible" aria-hidden>
            <g style={{ transformOrigin: '200px 230px' }} className={reduced ? '' : 'animate-[spin_38s_linear_infinite]'}>
              <circle cx="200" cy="230" r="190" fill="none" stroke="#477BFF" strokeOpacity="0.35" strokeDasharray="2 10" />
              <circle cx="200" cy="40" r="4" fill="#00E5FF" />
            </g>
            <g style={{ transformOrigin: '200px 230px' }} className={reduced ? '' : 'animate-[spin_24s_linear_infinite_reverse]'}>
              <circle cx="200" cy="230" r="160" fill="none" stroke="#00E5FF" strokeOpacity="0.28" strokeDasharray="60 30 4 30" />
              <circle cx="360" cy="230" r="3" fill="#8067FF" />
            </g>
          </svg>
        </Layer>

        {/* L3 — holographic frame */}
        <Layer z={0} mx={sx} my={sy}>
          <div className="absolute inset-x-[6%] bottom-0 top-[30%] overflow-hidden rounded-[30px] border border-cyan/30 bg-gradient-to-b from-[#12224a] via-navy to-ink shadow-[0_40px_120px_-30px_rgba(0,229,255,0.45)]">
            <div className="grid-bg absolute inset-0 opacity-80" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(0,229,255,0.22),transparent_60%)]" />
            {!reduced && <div className="absolute inset-x-0 h-24 animate-[scan_5s_ease-in-out_infinite] bg-gradient-to-b from-transparent via-cyan/15 to-transparent" />}
            {/* corner brackets */}
            {['left-3 top-3 border-l border-t', 'right-3 top-3 border-r border-t', 'left-3 bottom-3 border-l border-b', 'right-3 bottom-3 border-r border-b'].map((c) => (
              <span key={c} className={`absolute h-5 w-5 border-cyan/70 ${c}`} />
            ))}
            <div className="absolute bottom-4 left-5 font-mono text-[9.5px] tracking-[0.2em] text-cyan/80">ID · VERIFIED</div>
          </div>
        </Layer>

        {/* L4 — cut-out portrait, popping out above the frame */}
        <Layer z={60} mx={sx} my={sy} k={6}>
          <img
            src="img/portrait-cutout.webp"
            alt="Portrait of Chourouk Chedly"
            width={906}
            height={1000}
            loading="lazy"
            decoding="async"
            className="absolute bottom-0 left-1/2 w-[92%] -translate-x-1/2 drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)]"
            style={{ WebkitMaskImage: 'linear-gradient(to bottom, black 88%, transparent 100%)', maskImage: 'linear-gradient(to bottom, black 88%, transparent 100%)' }}
          />
          {/* rim light on the cut-out */}
          <motion.div className="pointer-events-none absolute inset-0 mix-blend-screen" style={{ background: glare }} />
        </Layer>

        {/* L5 — floating badges */}
        {badges.map((b, i) => (
          <Layer key={b.t} z={b.z} mx={sx} my={sy} k={14 + i * 3} className="pointer-events-none">
            <motion.div
              className="absolute whitespace-nowrap rounded-2xl border bg-ink/80 px-3.5 py-2 backdrop-blur-md"
              style={{ left: b.x, top: b.y, borderColor: `${b.c}55`, boxShadow: `0 10px 40px -12px ${b.c}` }}
              animate={reduced ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="font-mono text-[8.5px] tracking-[0.2em]" style={{ color: b.c }}>{b.s}</div>
              <div className="text-[12px] font-medium text-snow">{b.t}</div>
            </motion.div>
          </Layer>
        ))}
      </motion.div>

      {/* name plate (2D, always readable) */}
      <div className="relative mt-6 flex items-center justify-between rounded-2xl border border-white/[0.08] bg-navy/60 px-5 py-3.5">
        <div>
          <div className="font-display text-[15px] font-semibold text-snow">Chourouk Chedly</div>
          <div className="text-[12px] text-mute">Cloud Computing & Cybersecurity · ESPRIM</div>
        </div>
        <span className="flex items-center gap-2 font-mono text-[10px] tracking-[0.15em] text-cyan">
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-cyan" /> PFE · FEB 2027
        </span>
      </div>
    </div>
  )
}
