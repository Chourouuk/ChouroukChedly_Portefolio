import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { projects, type Project } from '../data/content'
import { diagrams } from './Diagrams'
import { Icon, SectionHeader, ease } from './ui'

function TiltPanel({ p }: { p: Project }) {
  const ref = useRef<HTMLDivElement>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 150, damping: 18 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 150, damping: 18 })
  const gx = useTransform(mx, [-0.5, 0.5], ['0%', '100%'])
  const gy = useTransform(my, [-0.5, 0.5], ['0%', '100%'])
  const bg = useTransform([gx, gy], ([x, y]) => `radial-gradient(500px circle at ${x} ${y}, ${p.accent}22, transparent 60%)`)
  const D = diagrams[p.diagram]
  return (
    <div style={{ perspective: 1200 }} className="h-full">
      <motion.div
        ref={ref}
        onPointerMove={(e) => {
          const r = ref.current!.getBoundingClientRect()
          mx.set((e.clientX - r.left) / r.width - 0.5)
          my.set((e.clientY - r.top) / r.height - 0.5)
        }}
        onPointerLeave={() => {
          mx.set(0)
          my.set(0)
        }}
        style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
        className="relative h-full overflow-hidden rounded-[28px] border border-white/[0.08] bg-gradient-to-br from-navy to-ink"
      >
        <motion.div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{ background: bg }}
        />
        <div className="grid-bg absolute inset-0 opacity-50" />
        <div className="absolute left-5 top-4 flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-mute">
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: p.accent }} /> ARCHITECTURE
        </div>
        <div className="relative px-4 pb-4 pt-10 sm:px-6" style={{ transform: 'translateZ(40px)' }}>
          <D />
        </div>
      </motion.div>
    </div>
  )
}

function ProjectCard({ p, i, onOpen }: { p: Project; i: number; onOpen: (slug: string) => void }) {
  const flip = i % 2 === 1
  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 1.1, ease }}
      className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12"
      aria-labelledby={`p-${p.slug}`}
    >
      <div className={`flex flex-col justify-center lg:col-span-5 ${flip ? 'lg:order-2' : ''}`}>
        <div className="flex items-baseline gap-4">
          <span className="font-display text-6xl font-bold leading-none text-transparent md:text-7xl" style={{ WebkitTextStroke: `1px ${p.accent}88` }}>
            {p.index}
          </span>
          <span className="font-mono text-[11px] tracking-[0.18em] text-mute">{p.context.toUpperCase()}</span>
        </div>
        <h3 id={`p-${p.slug}`} className="mt-5 font-display text-[1.9rem] font-semibold leading-tight tracking-[-0.02em] text-snow md:text-[2.3rem]">
          {p.title}
        </h3>
        <p className="mt-1 font-mono text-[12px]" style={{ color: p.accent }}>
          {p.name}
          {p.period ? ` · ${p.period}` : ''}
          {p.team ? ` · ${p.team}` : ''}
        </p>
        <p className="mt-4 text-[15px] leading-relaxed text-mute">{p.tagline}</p>
        {p.results && (
          <dl className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
            {p.results.map((r) => (
              <div key={r.label} className="rounded-xl border border-white/[0.07] bg-navy/40 px-3 py-2.5">
                <dt className="sr-only">{r.label}</dt>
                <dd className="font-display text-lg font-semibold" style={{ color: p.accent }}>{r.value}</dd>
                <dd className="text-[11px] leading-snug text-mute">{r.label}</dd>
              </div>
            ))}
          </dl>
        )}
        <ul className="mt-6 flex flex-wrap gap-2">
          {p.highlights.map((h) => (
            <li key={h} className="chip">{h}</li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={`#/projects/${p.slug}`}
            onClick={(e) => {
              e.preventDefault()
              onOpen(p.slug)
            }}
            className="btn-ghost"
          >
            Read the case study <Icon.ArrowUpRight width={16} />
          </a>
          {p.repo && (
            <a href={p.repo} target="_blank" rel="noreferrer" className="btn px-4 text-mute hover:text-snow">
              <Icon.Github /> Code
            </a>
          )}
        </div>
      </div>
      <div className={`min-h-[300px] lg:col-span-7 ${flip ? 'lg:order-1' : ''}`}>
        <button onClick={() => onOpen(p.slug)} className="block h-full w-full text-left" aria-label={`Open ${p.title} case study`}>
          <TiltPanel p={p} />
        </button>
      </div>
    </motion.article>
  )
}

export default function Projects({ onOpen }: { onOpen: (slug: string) => void }) {
  return (
    <section id="projects" className="relative py-28 md:py-40" aria-labelledby="projects-title">
      <div className="container-site">
        <SectionHeader
          index="03"
          eyebrow="Featured projects"
          title={<span id="projects-title">Real infrastructure. <span className="text-mute">Real constraints.</span></span>}
          intro="Five projects that show how I work — from a DevSecOps pipeline and an application in production on AWS to a SOC and a segmented data center. Each one opens into a full case study."
        />
        <div className="space-y-28 md:space-y-36">
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} p={p} i={i} onOpen={onOpen} />
          ))}
        </div>
      </div>
    </section>
  )
}
