import { lazy, Suspense, useState } from 'react'
import { site } from '../data/site'
import { use3D, useInView } from '../lib/hooks'
import { StaticVisual } from './Hero'
import { Icon, Reveal } from './ui'

const ContactScene = lazy(() => import('../three/ContactScene'))

const channels = [
  { icon: Icon.Mail, label: 'Email', value: site.email, href: `mailto:${site.email}` },
  { icon: Icon.Linkedin, label: 'LinkedIn', value: site.linkedin.replace(/^https?:\/\/(www\.)?/, ''), href: site.linkedin },
  { icon: Icon.Github, label: 'GitHub', value: site.github.replace(/^https?:\/\/(www\.)?/, ''), href: site.github },
]

export default function Contact() {
  const can3D = use3D()
  const [ref, inView] = useInView<HTMLDivElement>('300px')
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' })
  const [sent, setSent] = useState(false)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const subject = `Opportunity — ${form.company || form.name}`
    const body = `${form.message}\n\n— ${form.name}${form.company ? `, ${form.company}` : ''}\n${form.email}`
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const field = 'w-full rounded-2xl border border-white/10 bg-ink/60 px-4 py-3.5 text-[15px] text-snow placeholder:text-mute/60 outline-none transition focus:border-cyan/60 focus:bg-ink'

  return (
    <section id="contact" className="relative overflow-hidden py-28 md:py-40" aria-labelledby="contact-title">
      <div className="container-site relative">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <div className="flex items-center gap-4">
                <span className="font-mono text-[11px] text-mute">06</span>
                <span className="h-px w-10 bg-gradient-to-r from-cyan to-transparent" />
                <span className="eyebrow">Contact</span>
              </div>
            </Reveal>
            <Reveal i={1}>
              <h2 id="contact-title" className="h-section mt-6">
                Have a cybersecurity or cloud opportunity? <span className="text-gradient">Let’s connect.</span>
              </h2>
            </Reveal>

            <div ref={ref} className="relative mx-auto mt-6 aspect-square w-full max-w-[440px]">
              <div className="absolute inset-[12%] rounded-full bg-azure/15 blur-[70px]" />
              {can3D ? (
                <Suspense fallback={null}>{inView && <ContactScene active={inView} />}</Suspense>
              ) : (
                <StaticVisual className="h-full w-full" />
              )}
            </div>
          </div>

          <div className="lg:col-span-6">
            <Reveal>
              <ul className="space-y-3">
                {channels.map((c) => (
                  <li key={c.label}>
                    <a
                      href={c.href}
                      {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                      className="group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-navy/40 px-5 py-4 transition hover:border-cyan/40 hover:bg-navy/70"
                    >
                      <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-cyan">
                        <c.icon />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-mono text-[10.5px] tracking-[0.2em] text-mute">{c.label.toUpperCase()}</span>
                        <span className="block truncate text-[15px] text-snow">{c.value}</span>
                      </span>
                      <Icon.ArrowUpRight className="text-mute transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan" />
                    </a>
                  </li>
                ))}
                <li>
                  <a href={site.cv} download className="group flex items-center gap-4 rounded-2xl border border-cyan/25 bg-cyan/[0.05] px-5 py-4 transition hover:border-cyan/60">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-cyan/15 text-cyan">
                      <Icon.Download />
                    </span>
                    <span className="flex-1">
                      <span className="block font-mono text-[10.5px] tracking-[0.2em] text-mute">RESUME</span>
                      <span className="block text-[15px] text-snow">Download my CV (PDF)</span>
                    </span>
                  </a>
                </li>
              </ul>
            </Reveal>

            <Reveal i={1}>
              <form onSubmit={submit} className="glass mt-6 rounded-[28px] p-6 sm:p-8" aria-label="Contact form">
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block">
                    <span className="sr-only">Your name</span>
                    <input required className={field} placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" />
                  </label>
                  <label className="block">
                    <span className="sr-only">Your email</span>
                    <input required type="email" className={field} placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} autoComplete="email" />
                  </label>
                  <label className="block sm:col-span-2">
                    <span className="sr-only">Company</span>
                    <input className={field} placeholder="Company (optional)" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} autoComplete="organization" />
                  </label>
                  <label className="block sm:col-span-2">
                    <span className="sr-only">Message</span>
                    <textarea required rows={4} className={`${field} resize-none`} placeholder="Tell me about the opportunity…" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                  </label>
                </div>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-[12.5px] text-mute" aria-live="polite">
                    {sent ? 'Your email app should open with the message ready to send.' : 'Opens your email app — no data is stored on this site.'}
                  </p>
                  <button type="submit" className="btn-primary">
                    Send message <Icon.Arrow />
                  </button>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
