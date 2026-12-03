import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { achievements, certifications, timeline } from '../data/content'
import { Icon, Reveal, SectionHeader } from './ui'

gsap.registerPlugin(ScrollTrigger)

export default function Journey() {
  const wrap = useRef<HTMLDivElement>(null)
  const line = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!wrap.current || !line.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.fromTo(line.current, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: wrap.current, start: 'top 70%', end: 'bottom 60%', scrub: 0.6 } })
      gsap.utils.toArray<HTMLElement>('.tl-item').forEach((el) => {
        gsap.from(el, { opacity: 0, x: el.dataset.side === 'r' ? 40 : -40, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 82%' } })
        const dot = el.querySelector('.tl-dot')
        if (dot) gsap.from(dot, { scale: 0, duration: 0.6, ease: 'back.out(3)', scrollTrigger: { trigger: el, start: 'top 75%' } })
      })
    }, wrap)
    return () => ctx.revert()
  }, [])

  return (
    <section id="journey" className="relative overflow-x-clip py-28 md:py-40" aria-labelledby="journey-title">
      <div className="container-site">
        <SectionHeader index="04" eyebrow="Experience & education" title={<span id="journey-title">The path <span className="text-mute">so far.</span></span>} />

        <div ref={wrap} className="relative mx-auto max-w-5xl">
          <div className="absolute bottom-0 left-[11px] top-0 w-px bg-white/[0.07] md:left-1/2" />
          <div ref={line} className="absolute bottom-0 left-[11px] top-0 w-px origin-top bg-gradient-to-b from-cyan via-azure to-violet md:left-1/2" />

          <ol className="space-y-14 md:space-y-20">
            {timeline.map((t, i) => {
              const right = i % 2 === 1
              return (
                <li key={t.title} className="tl-item relative grid md:grid-cols-2 md:gap-16" data-side={right ? 'r' : 'l'}>
                  <span className="tl-dot absolute left-[5px] top-2 h-[13px] w-[13px] rounded-full border-2 border-ink md:left-1/2 md:-translate-x-1/2" style={{ background: t.kind === 'experience' ? '#00E5FF' : '#8067FF', boxShadow: `0 0 18px ${t.kind === 'experience' ? '#00E5FF' : '#8067FF'}` }} />
                  <div className={`pl-10 md:pl-0 ${right ? 'md:col-start-2' : 'md:text-right'}`}>
                    <div className={`flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] ${right ? '' : 'md:justify-end'}`}>
                      <span className="text-cyan">{t.period}</span>
                      <span className="rounded-full border border-white/10 px-2 py-0.5 text-[9.5px] text-mute">{t.kind === 'experience' ? 'EXPERIENCE' : 'EDUCATION'}</span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-snow md:text-2xl">{t.title}</h3>
                    <p className="mt-1 text-[14px] text-snow/70">
                      {t.org}
                      {t.place ? <span className="text-mute"> · {t.place}</span> : null}
                    </p>
                    <p className={`mt-3 max-w-md text-[14.5px] leading-relaxed text-mute ${right ? '' : 'md:ml-auto'}`}>{t.text}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>

        <div id="certifications" className="mt-32 scroll-mt-28">
          <Reveal>
            <div className="mb-8 flex items-end justify-between gap-6">
              <div>
                <span className="eyebrow">Certifications &amp; achievements</span>
                <h3 className="mt-3 font-display text-3xl font-semibold text-snow md:text-4xl">Verified credentials</h3>
              </div>
            </div>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((c, i) => {
              const verifiable = c.url && !c.url.startsWith('#')
              const Card = verifiable ? 'a' : 'div'
              return (
                <Reveal key={c.code} i={i}>
                  <Card
                    {...(verifiable ? { href: c.url, target: '_blank', rel: 'noreferrer' } : {})}
                    className="group relative block h-full overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-b from-navy/80 to-ink p-6 transition duration-500 hover:-translate-y-1 hover:border-cyan/30"
                  >
                    <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-cyan/10 blur-2xl transition group-hover:bg-cyan/20" />
                    <svg width="38" height="38" viewBox="0 0 64 64" aria-hidden className="relative">
                      <path d="M32 6 L54 14 V31 C54 45 44 54 32 58 C20 54 10 45 10 31 V14 Z" fill="rgba(0,229,255,0.06)" stroke="#00E5FF" strokeOpacity="0.6" strokeWidth="2" />
                      <path d="m23 32 6 6 12-12" fill="none" stroke="#7CF3FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <div className="relative mt-6 font-display text-2xl font-bold tracking-tight text-snow">{c.code}</div>
                    {c.name !== c.code && <div className="relative mt-1 text-[13px] text-mute">{c.name}</div>}
                    <div className="relative mt-5 flex items-center gap-1.5 font-mono text-[10.5px] tracking-[0.15em] text-cyan/80">
                      {verifiable ? (
                        <>
                          VERIFY <Icon.ArrowUpRight width={13} />
                        </>
                      ) : (
                        'OBTAINED'
                      )}
                    </div>
                  </Card>
                </Reveal>
              )
            })}
            {achievements.map((a, i) => (
              <Reveal key={a.label} i={certifications.length + i}>
                <div className="relative h-full overflow-hidden rounded-3xl border border-violet/30 bg-gradient-to-b from-violet/[0.12] to-ink p-6">
                  <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-violet/20 blur-2xl" />
                  <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#A592FF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="relative">
                    <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4ZM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4" />
                  </svg>
                  <div className="relative mt-6 font-display text-2xl font-bold tracking-tight text-snow">{a.value}</div>
                  <div className="relative mt-1 text-[13px] text-mute">{a.label}</div>
                  <div className="relative mt-5 font-mono text-[10.5px] tracking-[0.15em] text-violet">ACHIEVEMENT</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
