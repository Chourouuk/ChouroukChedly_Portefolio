import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { levelLabel, skillCategories, type Level } from '../data/content'
import { useReducedMotion } from '../lib/hooks'
import { Reveal, SectionHeader } from './ui'

const levelDots: Record<Level, number> = { applied: 3, working: 2, learning: 1 }

function LevelDots({ level, color }: { level: Level; color: string }) {
  return (
    <span className="inline-flex gap-1" aria-label={levelLabel[level]}>
      {[1, 2, 3].map((n) => (
        <span key={n} className="h-1.5 w-1.5 rounded-full" style={{ background: n <= levelDots[level] ? color : 'rgba(245,247,250,0.14)' }} />
      ))}
    </span>
  )
}

const W = 680
const H = 520
const ORBIT_CHIPS = 5 // chips shown per orbit (the full list is in the panel)
const orbits = skillCategories.map((_, i) => ({
  rx: 112 + i * 42,
  tilt: [-16, 12, -8, 18, -4, 10][i % 6],
  speed: (i % 2 ? -1 : 1) * (0.11 - i * 0.012),
}))
const RY = 0.6

function Universe({ active, setActive }: { active: string; setActive: (id: string) => void }) {
  const reduced = useReducedMotion()
  const chips = useMemo(
    () =>
      skillCategories.flatMap((c, ci) =>
        c.skills.slice(0, ORBIT_CHIPS).map((s, si) => ({ key: `${c.id}-${s.name}`, cat: c, skill: s, orbit: ci, a0: (si / ORBIT_CHIPS) * Math.PI * 2 + ci * 0.7 })),
      ),
    [],
  )
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const paused = useRef(false)
  const t = useRef(0)
  const [hover, setHover] = useState<string | null>(null)

  useEffect(() => {
    let raf = 0
    let last = performance.now()
    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      if (!paused.current && !reduced) t.current += dt
      chips.forEach((c, i) => {
        const el = refs.current[i]
        if (!el) return
        const o = orbits[c.orbit]
        const th = c.a0 + t.current * o.speed
        const x0 = Math.cos(th) * o.rx
        const y0 = Math.sin(th) * o.rx * RY
        const phi = (o.tilt * Math.PI) / 180
        const x = x0 * Math.cos(phi) - y0 * Math.sin(phi)
        const y = x0 * Math.sin(phi) + y0 * Math.cos(phi)
        const depth = (Math.sin(th) + 1) / 2 // 0 back, 1 front
        const s = 0.8 + depth * 0.25
        el.style.transform = `translate(-50%,-50%) translate(${x}px, ${y}px) scale(${s})`
        el.style.zIndex = String(Math.round(depth * 100))
        el.style.setProperty('--depth', String(0.35 + depth * 0.65))
      })
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [chips, reduced])

  return (
    <div className="relative mx-auto" style={{ width: W, height: H, maxWidth: '100%' }}>
      <svg className="absolute inset-0 h-full w-full" viewBox={`${-W / 2} ${-H / 2} ${W} ${H}`} aria-hidden>
        <defs>
          <radialGradient id="core">
            <stop offset="0" stopColor="#00E5FF" stopOpacity="0.55" />
            <stop offset="1" stopColor="#00E5FF" stopOpacity="0" />
          </radialGradient>
        </defs>
        {orbits.map((o, i) => {
          const c = skillCategories[i]
          const on = c.id === active
          return (
            <ellipse
              key={i}
              rx={o.rx}
              ry={o.rx * RY}
              transform={`rotate(${o.tilt})`}
              fill="none"
              stroke={c.color}
              strokeOpacity={on ? 0.75 : 0.22}
              strokeWidth={on ? 1.3 : 1}
              strokeDasharray={on ? '0' : '2 6'}
              style={{ transition: 'all .5s' }}
            />
          )
        })}
        <circle r="70" fill="url(#core)" />
        <circle r="30" fill="#0b1730" stroke="#00E5FF" strokeOpacity="0.6" />
        <path d="M0 -18 L14 -12 V0 C14 9 8 15 0 19 C-8 15 -14 9 -14 0 V-12 Z" fill="none" stroke="#7CF3FF" strokeWidth="1.6" />
      </svg>

      <div className="absolute left-1/2 top-1/2">
        {chips.map((c, i) => {
          const on = c.cat.id === active
          return (
            <button
              key={c.key}
              ref={(el) => {
                refs.current[i] = el
              }}
              onPointerEnter={() => {
                paused.current = true
                setHover(c.key)
              }}
              onPointerLeave={() => {
                paused.current = false
                setHover(null)
              }}
              onFocus={() => setActive(c.cat.id)}
              onClick={() => setActive(c.cat.id)}
              className="absolute left-0 top-0 whitespace-nowrap rounded-full border px-3 py-1.5 font-mono text-[11px] transition-[background,border-color,color,opacity] duration-300"
              style={{
                opacity: `calc(var(--depth, 1) * ${on ? 1 : 0.6})` as unknown as number,
                borderColor: on ? `${c.cat.color}90` : 'rgba(245,247,250,0.1)',
                background: on ? `${c.cat.color}1c` : 'rgba(13,20,36,0.85)',
                color: on ? '#F5F7FA' : '#8A94A8',
                boxShadow: on ? `0 0 22px -8px ${c.cat.color}` : 'none',
              }}
              aria-label={`${c.skill.name} — ${levelLabel[c.skill.level]}`}
            >
              {c.skill.name}
              {hover === c.key && (
                <span className="pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 rounded-lg border border-white/10 bg-navy px-3 py-2 text-left text-[10.5px] text-snow shadow-xl">
                  <span className="flex items-center gap-2">
                    <LevelDots level={c.skill.level} color={c.cat.color} /> {levelLabel[c.skill.level]}
                  </span>
                  {c.skill.usedIn && <span className="mt-1 block text-mute">↳ {c.skill.usedIn}</span>}
                </span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default function Skills() {
  const [active, setActive] = useState(skillCategories[0].id)
  const cat = skillCategories.find((c) => c.id === active)!

  return (
    <section id="skills" className="relative overflow-hidden py-28 md:py-40" aria-labelledby="skills-title">
      <div className="pointer-events-none absolute right-0 top-1/4 h-[520px] w-[520px] rounded-full bg-violet/10 blur-[140px]" />
      <div className="container-site relative">
        <SectionHeader
          index="02"
          eyebrow="Technical skills"
          title={<span id="skills-title">A connected <span className="text-gradient">skills universe.</span></span>}
          intro="No percentages. Each technology is marked by how I have actually used it — in a project, as working knowledge, or as something I am still learning."
        />

        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="hidden lg:sticky lg:top-24 lg:col-span-7 lg:block">
            <Reveal>
              <Universe active={active} setActive={setActive} />
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <div role="tablist" aria-label="Skill categories" className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {skillCategories.map((c) => (
                <button
                  key={c.id}
                  role="tab"
                  aria-selected={c.id === active}
                  aria-controls="skill-panel"
                  onClick={() => setActive(c.id)}
                  className={`group rounded-2xl border px-4 py-3 text-left transition-all duration-300 ${c.id === active ? 'border-white/20 bg-white/[0.05]' : 'border-white/[0.06] hover:border-white/15'}`}
                >
                  <span className="font-mono text-[10px] tracking-[0.2em]" style={{ color: c.color }}>{c.short}</span>
                  <span className="mt-1 block text-[13.5px] font-medium text-snow">{c.title}</span>
                </button>
              ))}
            </div>

            <div id="skill-panel" role="tabpanel" className="glass relative mt-4 min-h-[380px] overflow-hidden rounded-3xl p-6 sm:p-7">
              <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full blur-[70px] transition-colors duration-500" style={{ background: `${cat.color}30` }} />
              <AnimatePresence mode="wait">
                <motion.div key={cat.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35 }} className="relative">
                  <h3 className="font-display text-2xl font-semibold text-snow">{cat.title}</h3>
                  <p className="mt-2 text-[14px] text-mute">{cat.blurb}</p>
                  <ul className="mt-6 divide-y divide-white/[0.06]">
                    {cat.skills.map((s) => (
                      <li key={s.name} className="flex items-center justify-between gap-3 py-2.5">
                        <div>
                          <span className="text-[14.5px] text-snow/95">{s.name}</span>
                          {s.usedIn && <span className="ml-2 hidden font-mono text-[10.5px] text-mute sm:inline">— {s.usedIn}</span>}
                        </div>
                        <span className="flex shrink-0 items-center gap-2.5">
                          <span className="hidden font-mono text-[10px] text-mute sm:inline">{levelLabel[s.level]}</span>
                          <LevelDots level={s.level} color={cat.color} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[10.5px] text-mute">
              {(Object.keys(levelLabel) as Level[]).map((l) => (
                <span key={l} className="flex items-center gap-2">
                  <LevelDots level={l} color="#00E5FF" /> {levelLabel[l]}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
