import { lazy, Suspense, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { use3D, useInView, useIsMobile } from '../lib/hooks'
import { anchor } from '../lib/scroll'
import { site } from '../data/site'
import { Icon, ease } from './ui'

const HeroScene = lazy(() => import('../three/HeroScene'))

export function StaticVisual({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden>
      <defs>
        <radialGradient id="sg" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#2b6dff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#080B12" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sl" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#00E5FF" />
          <stop offset="1" stopColor="#8067FF" />
        </linearGradient>
      </defs>
      <circle cx="200" cy="200" r="200" fill="url(#sg)" />
      <circle cx="200" cy="200" r="120" fill="none" stroke="#477BFF" strokeOpacity="0.35" />
      {[0, 30, 60, 90, 120, 150].map((r) => (
        <ellipse key={r} cx="200" cy="200" rx="120" ry="40" fill="none" stroke="#00E5FF" strokeOpacity="0.14" transform={`rotate(${r} 200 200)`} />
      ))}
      <ellipse cx="200" cy="200" rx="175" ry="52" fill="none" stroke="#477BFF" strokeOpacity="0.4" strokeDasharray="3 7" transform="rotate(-12 200 200)" />
      <path d="M200 140 L240 154 V188 C240 214 222 232 200 242 C178 232 160 214 160 188 V154 Z" fill="#0b1730" stroke="url(#sl)" strokeWidth="2.5" />
      <circle cx="200" cy="184" r="8" fill="#7CF3FF" />
      <path d="M196 188 h8 l3 22 h-14 Z" fill="#7CF3FF" />
    </svg>
  )
}

const name1 = 'CHOUROUK'
const name2 = 'CHEDLY'

function SplitName({ text, delay, ready, gradient }: { text: string; delay: number; ready: boolean; gradient?: [string, string] }) {
  const mix = (i: number) => {
    if (!gradient) return undefined
    const t = text.length > 1 ? i / (text.length - 1) : 0
    const a = gradient[0].match(/\w\w/g)!.map((h) => parseInt(h, 16))
    const b = gradient[1].match(/\w\w/g)!.map((h) => parseInt(h, 16))
    return `rgb(${a.map((v, k) => Math.round(v + (b[k] - v) * t)).join(',')})`
  }
  return (
    <span className="block overflow-hidden" aria-hidden>
      {text.split('').map((c, i) => (
        <motion.span
          key={i}
          className="inline-block"
          style={{ color: mix(i) }}
          initial={{ y: '110%' }}
          animate={ready ? { y: '0%' } : undefined}
          transition={{ duration: 1.1, ease, delay: delay + i * 0.035 }}
        >
          {c}
        </motion.span>
      ))}
    </span>
  )
}

export default function Hero({ ready }: { ready: boolean }) {
  const can3D = use3D()
  const mobile = useIsMobile()
  const [ref, inView] = useInView<HTMLElement>('0px')
  const spot = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = spot.current
    if (!el) return
    const on = (e: PointerEvent) => {
      el.style.background = `radial-gradient(600px circle at ${e.clientX}px ${e.clientY}px, rgba(0,229,255,0.07), transparent 60%)`
    }
    window.addEventListener('pointermove', on, { passive: true })
    return () => window.removeEventListener('pointermove', on)
  }, [])

  const d = 0.1
  const on = (v: Record<string, number | string>) => (ready ? v : undefined)
  return (
    <section id="top" ref={ref} className="relative flex min-h-[100svh] items-center overflow-hidden pb-28 pt-28 md:pb-24" aria-labelledby="hero-title">
      {/* background layers */}
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-70" />
      <div ref={spot} className="pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[480px] w-[480px] rounded-full bg-azure/10 blur-[120px]" />

      <div className="absolute inset-0">
        {can3D ? (
          <Suspense fallback={null}>
            <motion.div className="h-full w-full" initial={{ opacity: 0 }} animate={{ opacity: ready ? 1 : 0 }} transition={{ duration: 1.8, ease }}>
              <HeroScene active={inView} mobile={mobile} />
            </motion.div>
          </Suspense>
        ) : (
          <div className="flex h-full w-full items-start justify-center pt-24 md:items-center md:justify-end md:pr-[6vw] md:pt-0">
            <StaticVisual className="w-[78vw] max-w-[560px] opacity-80 md:w-[46vw]" />
          </div>
        )}
      </div>
      {/* legibility gradient for text side */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-transparent md:via-ink/40" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />

      <div className="container-site relative z-10 mt-[36vh] md:mt-0">
        <div className="max-w-[680px]">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={on({ opacity: 1, y: 0 })} transition={{ duration: 0.8, ease, delay: d }}>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-cyan/25 bg-cyan/[0.06] px-3 py-1.5 font-mono text-[9px] tracking-[0.06em] text-cyan sm:px-3.5 sm:text-[11px] sm:tracking-[0.14em]">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-cyan" />
              OPEN TO INTERNATIONAL PFE OPPORTUNITIES — 2027
            </span>
          </motion.div>

          <h1 id="hero-title" className="mt-7 font-display font-bold leading-[0.9] tracking-[-0.045em] text-snow" style={{ fontSize: 'clamp(3rem, 9.4vw, 6.9rem)' }}>
            <span className="sr-only">Chourouk Chedly</span>
            <SplitName text={name1} delay={d + 0.1} ready={ready} />
            <SplitName text={name2} delay={d + 0.3} ready={ready} gradient={['#9FF6FF', '#7A6BFF']} />
          </h1>

          <motion.p className="mt-6 font-mono text-[12px] uppercase tracking-[0.22em] text-snow/70 sm:text-[13px]" initial={{ opacity: 0 }} animate={on({ opacity: 1 })} transition={{ duration: 1, delay: d + 0.7 }}>
            Cybersecurity &amp; Cloud Computing Engineering Student
          </motion.p>

          <motion.p className="mt-6 font-display text-[1.35rem] font-light leading-snug text-snow sm:text-2xl md:text-[1.75rem]" initial={{ opacity: 0, y: 14 }} animate={on({ opacity: 1, y: 0 })} transition={{ duration: 1, ease, delay: d + 0.85 }}>
            “Securing Digital Infrastructure.
            <br />
            <span className="text-cyan">Building a Smarter Cloud.</span>”
          </motion.p>

          <motion.p className="mt-5 max-w-[540px] text-[15px] leading-relaxed text-mute" initial={{ opacity: 0, y: 14 }} animate={on({ opacity: 1, y: 0 })} transition={{ duration: 1, ease, delay: d + 1 }}>
            Engineering student passionate about cybersecurity, cloud infrastructure, network security, and DevSecOps. Interested in building secure, resilient, and scalable digital environments.
          </motion.p>

          <motion.div className="mt-9 flex flex-wrap items-center gap-3" initial={{ opacity: 0, y: 14 }} animate={on({ opacity: 1, y: 0 })} transition={{ duration: 1, ease, delay: d + 1.15 }}>
            <a href="#projects" onClick={anchor('projects')} className="btn-primary">
              Explore My Work <Icon.Arrow />
            </a>
            <a href={site.cv} download className="btn-ghost">
              <Icon.Download /> Download My CV
            </a>
          </motion.div>

          <motion.p className="mt-8 flex items-center gap-2 text-[13px] text-mute" initial={{ opacity: 0 }} animate={on({ opacity: 1 })} transition={{ duration: 1, delay: d + 1.3 }}>
            <Icon.Pin width={15} className="text-cyan" /> {site.location} <span className="text-snow/20">|</span> Open to international opportunities
          </motion.p>
        </div>
      </div>

      {/* HUD strip: the 10-second message */}
      <motion.div className="absolute inset-x-0 bottom-0 z-10 hidden border-t hairline md:block" initial={{ opacity: 0 }} animate={{ opacity: ready ? 1 : 0 }} transition={{ duration: 1, delay: d + 1.5 }}>
        <div className="container-site grid grid-cols-4 divide-x divide-white/[0.06] font-mono text-[11px]">
          {[
            ['FOCUS', 'Cybersecurity · Pentest\nNetwork Security · SOC\nCloud · DevSecOps'],
            ['PROJECTS', '5 case studies · 1 in production'],
            ['EXPERIENCE', 'Internship · Insimplo SARL'],
            ['AVAILABLE', 'From Feb 2027 · 4–6 months'],
          ].map(([k, v]) => (
            <div key={k} className="px-5 py-4 first:pl-0">
              <div className="text-mute/70 tracking-[0.2em]">{k}</div>
              <div className="mt-1 whitespace-pre-line text-snow/85">{v}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
