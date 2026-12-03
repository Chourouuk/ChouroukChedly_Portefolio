import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { projects } from '../data/content'
import { site } from '../data/site'
import { diagrams } from './Diagrams'
import { Icon, ease } from './ui'

function Block({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <motion.section initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.8, ease }} className="grid gap-6 border-t hairline py-12 md:grid-cols-12 md:py-16">
      <div className="md:col-span-4">
        <span className="font-mono text-[11px] text-mute">{n}</span>
        <h2 className="mt-2 font-display text-2xl font-semibold text-snow">{title}</h2>
      </div>
      <div className="md:col-span-8">{children}</div>
    </motion.section>
  )
}

export default function CaseStudy({ slug, onClose, onOpen }: { slug: string; onClose: () => void; onOpen: (s: string) => void }) {
  const idx = projects.findIndex((p) => p.slug === slug)
  const p = projects[idx]
  const next = projects[(idx + 1) % projects.length]
  const box = useRef<HTMLDivElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    closeBtn.current?.focus({ preventScroll: true })
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  useEffect(() => {
    box.current?.scrollTo({ top: 0 })
    if (p) document.title = `${p.title} — Chourouk Chedly`
    return () => {
      document.title = 'Chourouk Chedly — Cybersecurity & Cloud Computing Engineering Student'
    }
  }, [slug, p])

  if (!p) return null
  const D = diagrams[p.diagram]

  return (
    <motion.div
      ref={box}
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      aria-labelledby="cs-title"
      className="fixed inset-0 z-[70] overflow-y-auto bg-ink"
      initial={{ clipPath: 'inset(100% 0 0 0)' }}
      animate={{ clipPath: 'inset(0% 0 0 0)' }}
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.9, ease }}
    >
      <div className="grid-bg pointer-events-none fixed inset-0 opacity-50" />
      <div className="pointer-events-none fixed -top-40 right-0 h-[520px] w-[520px] rounded-full blur-[150px]" style={{ background: `${p.accent}22` }} />

      <div className="sticky top-0 z-10 border-b hairline bg-ink/80 backdrop-blur-xl">
        <div className="container-site flex items-center justify-between py-4">
          <button ref={closeBtn} onClick={onClose} className="inline-flex items-center gap-2 text-[13px] text-mute transition hover:text-snow">
            <Icon.Arrow className="rotate-180" width={16} /> Back to portfolio
          </button>
          <span className="font-mono text-[11px] tracking-[0.2em] text-mute">
            CASE STUDY {p.index} / {String(projects.length).padStart(2, '0')}
          </span>
        </div>
      </div>

      <article className="container-site relative pb-24">
        <header className="py-16 md:py-24">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="font-mono text-[12px] tracking-[0.18em]" style={{ color: p.accent }}>
            {p.name.toUpperCase()} · {p.context.toUpperCase()}
            {p.period ? ` · ${p.period.toUpperCase()}` : ''}
            {p.team ? ` · ${p.team.toUpperCase()}` : ''}
          </motion.p>
          <motion.h1 id="cs-title" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: 0.45 }} className="mt-5 max-w-4xl font-display font-bold leading-[0.98] tracking-[-0.04em] text-snow" style={{ fontSize: 'clamp(2.4rem, 6.5vw, 5.4rem)' }}>
            {p.title}
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: 0.6 }} className="mt-6 max-w-2xl text-lg leading-relaxed text-mute">
            {p.tagline}
          </motion.p>
        </header>

        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease, delay: 0.7 }} className="relative overflow-hidden rounded-[28px] border border-white/[0.08] bg-gradient-to-br from-navy to-ink p-4 sm:p-8">
          <div className="grid-bg absolute inset-0 opacity-50" />
          <div className="relative mx-auto max-w-4xl">
            <D />
          </div>
        </motion.div>
        <p className="mt-3 font-mono text-[10.5px] tracking-[0.15em] text-mute/70">ARCHITECTURE DIAGRAM — SIMPLIFIED</p>

        <div className="mt-10">
          <Block n="01" title="Project overview">
            <p className="text-[16px] leading-relaxed text-snow/85">{p.overview}</p>
          </Block>

          {p.results && (
            <Block n="★" title="Key results">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {p.results.map((r) => (
                  <div key={r.label} className="rounded-2xl border border-white/[0.08] bg-navy/40 p-4">
                    <div className="font-display text-2xl font-bold" style={{ color: p.accent }}>{r.value}</div>
                    <div className="mt-1 text-[12.5px] leading-snug text-mute">{r.label}</div>
                  </div>
                ))}
              </div>
            </Block>
          )}

          <Block n="02" title="Technologies used">
            <ul className="flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <li key={t} className="chip !text-[12px]">{t}</li>
              ))}
            </ul>
          </Block>

          <Block n="03" title="My responsibilities">
            <ul className="space-y-3">
              {p.responsibilities.map((r) => (
                <li key={r} className="flex gap-3 text-[15.5px] leading-relaxed text-snow/85">
                  <Icon.Check className="mt-1 shrink-0" style={{ color: p.accent }} /> {r}
                </li>
              ))}
            </ul>
          </Block>

          <Block n="04" title="Challenges & solutions">
            <div className="space-y-4">
              {p.challenges.map((c, i) => (
                <div key={i} className="grid overflow-hidden rounded-2xl border border-white/[0.07] sm:grid-cols-2">
                  <div className="bg-white/[0.02] p-5">
                    <div className="font-mono text-[10px] tracking-[0.2em] text-mute">CHALLENGE</div>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-snow/85">{c.problem}</p>
                  </div>
                  <div className="border-t border-white/[0.07] p-5 sm:border-l sm:border-t-0" style={{ background: `${p.accent}0a` }}>
                    <div className="font-mono text-[10px] tracking-[0.2em]" style={{ color: p.accent }}>SOLUTION</div>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-snow/85">{c.solution}</p>
                  </div>
                </div>
              ))}
            </div>
          </Block>

          {p.screenshots && p.screenshots.length > 0 && (
            <Block n="05" title="Screenshots">
              <div className="grid gap-4 sm:grid-cols-2">
                {p.screenshots.map((s) => (
                  <figure key={s.src} className="overflow-hidden rounded-2xl border border-white/[0.08]">
                    <img src={s.src} alt={s.caption} loading="lazy" className="w-full" />
                    <figcaption className="px-4 py-3 text-[12.5px] text-mute">{s.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </Block>
          )}

          <Block n={p.screenshots?.length ? '06' : '05'} title="Key lessons learned">
            <ol className="space-y-4">
              {p.lessons.map((l, i) => (
                <li key={l} className="flex gap-4 text-[16px] leading-relaxed text-snow/90">
                  <span className="font-mono text-[12px] text-mute">{String(i + 1).padStart(2, '0')}</span>
                  {l}
                </li>
              ))}
            </ol>
          </Block>

          <Block n={p.screenshots?.length ? '07' : '06'} title="Source & details">
            <div className="flex flex-wrap gap-3">
              {p.repo ? (
                <a href={p.repo} target="_blank" rel="noreferrer" className="btn-ghost">
                  <Icon.Github /> View on GitHub
                </a>
              ) : (
                <a href={`mailto:${site.email}?subject=${encodeURIComponent(`About ${p.title}`)}`} className="btn-ghost">
                  <Icon.Mail /> Documentation available on request
                </a>
              )}
            </div>
          </Block>
        </div>

        <button
          onClick={() => onOpen(next.slug)}
          className="group mt-10 block w-full rounded-[28px] border border-white/[0.08] p-8 text-left transition hover:border-white/20 md:p-12"
        >
          <span className="font-mono text-[11px] tracking-[0.2em] text-mute">NEXT CASE STUDY</span>
          <span className="mt-3 flex items-center justify-between gap-6 font-display text-3xl font-semibold text-snow md:text-5xl">
            {next.title}
            <Icon.ArrowUpRight width={40} height={40} className="shrink-0 text-cyan transition group-hover:translate-x-1 group-hover:-translate-y-1" />
          </span>
        </button>
      </article>
    </motion.div>
  )
}
