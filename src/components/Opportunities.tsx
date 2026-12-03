import { motion } from 'framer-motion'
import { languages, lookingFor } from '../data/content'
import { site } from '../data/site'
import { anchor } from '../lib/scroll'
import { Icon, Reveal, ease } from './ui'

const facts = [
  { icon: Icon.Clock, k: 'Duration', v: '4 – 6 months' },
  { icon: Icon.Calendar, k: 'Availability', v: 'From February 2027' },
  { icon: Icon.Globe, k: 'Location', v: 'Tunisia or international' },
  { icon: Icon.Plane, k: 'Relocation', v: 'Open to relocation' },
]

const why = [
  { t: 'Builder’s mindset', d: 'A software-engineering degree first, then security — I read code and architecture, not only scan results.' },
  { t: 'Hands-on, end to end', d: 'A DevSecOps pipeline down to Kubernetes, an application in production on AWS, a SOC with Wazuh and Snort.' },
  { t: 'Ready to work abroad', d: `Professional experience from a DevSecOps internship, and four languages: ${languages.join(', ')}.` },
]

export default function Opportunities() {
  return (
    <section id="opportunities" className="relative overflow-hidden py-28 md:py-40" aria-labelledby="opp-title">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(71,123,255,0.14),transparent_60%)]" />
      <div className="container-site relative">
        <Reveal>
          <div className="flex items-center gap-4">
            <span className="font-mono text-[11px] text-mute">05</span>
            <span className="h-px w-10 bg-gradient-to-r from-cyan to-transparent" />
            <span className="eyebrow">International opportunities</span>
          </div>
        </Reveal>
        <motion.h2
          id="opp-title"
          className="mt-8 max-w-5xl font-display font-bold leading-[0.95] tracking-[-0.045em] text-snow"
          style={{ fontSize: 'clamp(2.5rem, 7vw, 6rem)' }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease }}
        >
          LET’S BUILD A MORE <span className="text-gradient">SECURE DIGITAL FUTURE.</span>
        </motion.h2>

        <div className="mt-16 grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="glass relative h-full overflow-hidden rounded-[28px] p-7 sm:p-10">
              <div className="absolute -left-20 -top-20 h-60 w-60 rounded-full bg-cyan/10 blur-3xl" />
              <span className="font-mono text-[11px] tracking-[0.2em] text-mute">ACTIVELY LOOKING FOR</span>
              <ul className="relative mt-6 divide-y divide-white/[0.06]">
                {lookingFor.map((r, i) => (
                  <motion.li
                    key={r}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, ease, delay: i * 0.08 }}
                    className="group flex items-center justify-between py-4"
                  >
                    <span className={`font-display text-lg sm:text-2xl ${i === 0 ? 'text-snow' : 'text-snow/80'}`}>
                      {r}
                      {i === 0 && <span className="ml-3 rounded-full bg-cyan/15 px-2.5 py-1 align-middle font-mono text-[10px] tracking-[0.15em] text-cyan">PRIORITY</span>}
                    </span>
                    <Icon.Check className="shrink-0 text-mute transition group-hover:text-cyan" />
                  </motion.li>
                ))}
              </ul>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-2">
            {facts.map((f, i) => (
              <Reveal key={f.k} i={i}>
                <div className="h-full rounded-3xl border border-white/[0.08] bg-navy/50 p-6">
                  <f.icon className="text-cyan" />
                  <div className="mt-6 font-mono text-[10.5px] tracking-[0.2em] text-mute">{f.k.toUpperCase()}</div>
                  <div className="mt-1.5 font-display text-lg font-semibold leading-snug text-snow">{f.v}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {why.map((w, i) => (
            <Reveal key={w.t} i={i}>
              <div className="h-full rounded-3xl border border-white/[0.06] p-6">
                <div className="font-mono text-[11px] text-cyan">0{i + 1}</div>
                <h3 className="mt-3 font-display text-lg font-semibold text-snow">{w.t}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-mute">{w.d}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-12 flex flex-wrap gap-3">
            <a href="#contact" onClick={anchor('contact')} className="btn-primary">
              Get in touch <Icon.Arrow />
            </a>
            <a href={site.cv} download className="btn-ghost">
              <Icon.Download /> Download My CV
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
