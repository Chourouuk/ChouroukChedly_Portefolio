import { motion } from 'framer-motion'
import { Icon, Reveal, SectionHeader } from './ui'
import { languages } from '../data/content'
import Portrait from './Portrait'

const focus = [
  { icon: Icon.Shield, title: 'Network security & SOC', text: 'SIEM (Wazuh), IDS (Snort), segmentation, Zero Trust' },
  { icon: Icon.Search, title: 'Pentest & application security', text: 'OWASP Top 10, XSS, access control and API testing' },
  { icon: Icon.Cloud, title: 'Cloud security', text: 'AWS, OpenStack, Kubernetes, Nginx + WAF' },
  { icon: Icon.Pipeline, title: 'DevSecOps', text: 'Jenkins, GitHub Actions, SonarQube, Trivy, Cosign' },
  { icon: Icon.Network, title: 'Identity & access', text: 'Keycloak, MFA, RBAC, HashiCorp Vault' },
]

const stats = [
  { v: '5', l: 'case studies' },
  { v: '1', l: 'app in production on AWS' },
  { v: '2nd', l: 'place in a CTF' },
]

export default function About() {
  return (
    <section id="about" className="relative overflow-x-clip py-28 md:py-40" aria-labelledby="about-title">
      <div className="container-site">
        <SectionHeader
          index="01"
          eyebrow="About"
          title={<span id="about-title">Security, from the cable <span className="text-mute">to the cloud.</span></span>}
        />
        <div className="grid items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="font-display text-xl font-light leading-relaxed text-snow md:text-[1.55rem]">
                I’m a final-year engineering student in <span className="text-cyan">Cloud Computing &amp; Cybersecurity</span> at ESPRIM, Tunisia — with a bachelor’s degree in software engineering behind me.
              </p>
            </Reveal>
            <Reveal i={1}>
              <p className="mt-6 text-[15px] leading-relaxed text-mute">
                That development background shapes how I approach security: I want to understand how a system is built before testing how it breaks. I’ve built DevSecOps chains (Jenkins, GitHub Actions, SonarQube, Trivy, Kubernetes), deployed an application to production on AWS, run a SIEM (Wazuh), worked on identity with Keycloak, and tested applications during a cybersecurity internship.
              </p>
            </Reveal>
            <Reveal i={2}>
              <p className="mt-4 text-[15px] leading-relaxed text-mute">
                I’m looking for a <span className="text-snow">4–6 month final-year internship (PFE) starting February 2027</span> in network security, SOC, pentest, cloud security or DevSecOps.
              </p>
            </Reveal>

            <Reveal i={3}>
              <div className="mt-8 grid grid-cols-3 gap-3">
                {stats.map((s) => (
                  <div key={s.l} className="rounded-2xl border border-white/[0.08] bg-navy/40 px-4 py-4">
                    <div className="font-display text-2xl font-bold text-gradient">{s.v}</div>
                    <div className="mt-1 text-[12px] leading-snug text-mute">{s.l}</div>
                  </div>
                ))}
              </div>
            </Reveal>

            <ul className="mt-8 space-y-1">
              {focus.map((f, i) => (
                <Reveal key={f.title} i={i}>
                  <li className="group flex items-start gap-4 rounded-xl border border-transparent px-4 py-3 transition-colors duration-300 hover:border-cyan/25 hover:bg-cyan/[0.04]">
                    <f.icon className="mt-0.5 shrink-0 text-cyan" />
                    <span>
                      <span className="block text-[15px] text-snow/95">{f.title}</span>
                      <span className="block text-[13px] text-mute">{f.text}</span>
                    </span>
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
          <motion.div className="lg:col-span-6" initial={{ opacity: 0, scale: 0.92, y: 30 }} whileInView={{ opacity: 1, scale: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}>
            <Portrait />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
