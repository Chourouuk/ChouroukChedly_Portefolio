import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Icon, Reveal, SectionHeader } from './ui'
import { languages } from '../data/content'

const focus = [
  { icon: Icon.Shield, title: 'Cybersecurity & infrastructure security', layer: 0 },
  { icon: Icon.Cloud, title: 'Cloud computing & architecture', layer: 4 },
  { icon: Icon.Network, title: 'Network administration & security', layer: 3 },
  { icon: Icon.Pipeline, title: 'DevSecOps & CI/CD', layer: 2 },
  { icon: Icon.Search, title: 'Security testing & vulnerability analysis', layer: 1 },
]

const layers = [
  { name: 'Identity & Access', tag: 'IAM · MFA · RBAC', color: '#00E5FF' },
  { name: 'Applications & APIs', tag: 'OWASP · XSS · Auth testing', color: '#5fd0ff' },
  { name: 'Containers & Pipelines', tag: 'Docker · GitLab CI/CD', color: '#477BFF' },
  { name: 'Network', tag: 'VLAN · DMZ · ACL · VPN', color: '#6a6cff' },
  { name: 'Cloud & Data Center', tag: 'AWS · Virtualization · HA', color: '#8067FF' },
]

function SecurityStack({ hl, setHl }: { hl: number | null; setHl: (n: number | null) => void }) {
  const box = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  return (
    <div
      ref={box}
      className="relative mx-auto aspect-square w-full max-w-[520px] select-none"
      style={{ perspective: '1400px' }}
      onPointerMove={(e) => {
        const r = box.current!.getBoundingClientRect()
        setTilt({ x: ((e.clientY - r.top) / r.height - 0.5) * -10, y: ((e.clientX - r.left) / r.width - 0.5) * 14 })
      }}
      onPointerLeave={() => {
        setTilt({ x: 0, y: 0 })
        setHl(null)
      }}
      role="img"
      aria-label="Defense-in-depth stack: identity, applications, pipelines, network and cloud layers"
    >
      <div className="absolute inset-0 rounded-full bg-azure/10 blur-[90px]" />
      <div
        className="absolute inset-0 transition-transform duration-300 ease-out"
        style={{ transformStyle: 'preserve-3d', transform: `rotateX(${58 + tilt.x}deg) rotateZ(${-38 + tilt.y}deg)` }}
      >
        {layers.map((l, i) => {
          const z = (layers.length - 1 - i) * 54 - 100
          const on = hl === i
          return (
            <div
              key={l.name}
              onPointerEnter={() => setHl(i)}
              className="absolute left-1/2 top-1/2 h-[58%] w-[58%] rounded-[22px] border transition-all duration-500"
              style={{
                transform: `translate(-50%,-50%) translateZ(${z + (on ? 22 : 0)}px)`,
                borderColor: on ? l.color : `${l.color}55`,
                background: `linear-gradient(135deg, ${l.color}${on ? '30' : '14'}, rgba(13,20,36,0.75))`,
                boxShadow: on ? `0 0 60px -6px ${l.color}aa, inset 0 0 40px -10px ${l.color}` : `0 0 30px -18px ${l.color}`,
              }}
            >
              <div className="absolute inset-3 rounded-[16px] border border-dashed" style={{ borderColor: `${l.color}30` }} />
              <div className="absolute left-4 top-3 font-mono text-[10px] tracking-[0.2em]" style={{ color: l.color }}>
                L{layers.length - i}
              </div>
              {[0, 1, 2].map((k) => (
                <span key={k} className="absolute h-1.5 w-1.5 rounded-full" style={{ background: l.color, left: `${30 + k * 20}%`, top: `${45 + (k % 2) * 15}%`, opacity: on ? 1 : 0.5 }} />
              ))}
            </div>
          )
        })}
      </div>
      {/* labels (2D, readable) */}
      <div className="pointer-events-none absolute -right-2 top-1/2 hidden -translate-y-1/2 space-y-2.5 sm:block">
        {layers.map((l, i) => (
          <div key={l.name} className={`text-right transition-all duration-300 ${hl === null || hl === i ? 'opacity-100' : 'opacity-30'}`}>
            <div className="text-[12px] font-medium text-snow">{l.name}</div>
            <div className="font-mono text-[10px]" style={{ color: l.color }}>{l.tag}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function About() {
  const [hl, setHl] = useState<number | null>(null)
  return (
    <section id="about" className="relative overflow-x-clip py-28 md:py-40" aria-labelledby="about-title">
      <div className="container-site">
        <SectionHeader
          index="01"
          eyebrow="About"
          title={<span id="about-title">Security, from the cable <span className="text-mute">to the cloud.</span></span>}
        />
        <div className="grid items-center gap-16 md:grid-cols-12">
          <div className="md:col-span-6">
            <Reveal>
              <p className="font-display text-xl font-light leading-relaxed text-snow md:text-[1.55rem]">
                I’m a third-year engineering student in <span className="text-cyan">Cloud Computing &amp; Cybersecurity</span> at ESPRIM, Tunisia — with a bachelor’s degree in software engineering behind me.
              </p>
            </Reveal>
            <Reveal i={1}>
              <p className="mt-6 text-[15px] leading-relaxed text-mute">
                That development background shapes how I approach security: I want to understand how a system is built before testing how it breaks. Through academic projects and a DevSecOps internship, I’ve worked on segmented network architectures, security monitoring, application security testing and CI/CD pipelines.
              </p>
            </Reveal>
            <Reveal i={2}>
              <p className="mt-4 text-[15px] leading-relaxed text-mute">
                I’m now looking for a final-year internship where I can contribute to real infrastructure, and keep learning from experienced security and cloud engineers.
              </p>
            </Reveal>

            <ul className="mt-10 space-y-1">
              {focus.map((f, i) => (
                <Reveal key={f.title} i={i}>
                  <li
                    onPointerEnter={() => setHl(f.layer)}
                    onPointerLeave={() => setHl(null)}
                    className={`group flex items-center gap-4 rounded-xl border px-4 py-3 transition-colors duration-300 ${hl === f.layer ? 'border-cyan/30 bg-cyan/[0.05]' : 'border-transparent'}`}
                  >
                    <f.icon className="shrink-0 text-cyan" />
                    <span className="text-[15px] text-snow/90">{f.title}</span>
                  </li>
                </Reveal>
              ))}
            </ul>

            <Reveal i={3}>
              <div className="mt-8 flex flex-wrap items-center gap-2">
                <span className="mr-2 font-mono text-[11px] tracking-[0.2em] text-mute">LANGUAGES</span>
                {languages.map((l) => (
                  <span key={l} className="chip">{l}</span>
                ))}
              </div>
            </Reveal>
          </div>
          <motion.div className="md:col-span-6" initial={{ opacity: 0, scale: 0.94 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}>
            <SecurityStack hl={hl} setHl={setHl} />
            <p className="mt-2 text-center font-mono text-[10.5px] tracking-[0.2em] text-mute/70">DEFENSE IN DEPTH — HOVER A LAYER</p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
