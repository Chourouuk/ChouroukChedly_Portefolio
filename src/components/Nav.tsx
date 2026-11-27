import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { anchor } from '../lib/scroll'
import { site } from '../data/site'
import { Icon } from './ui'

const links = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'opportunities', label: 'Opportunities' },
  { id: 'contact', label: 'Contact' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    links.forEach((l) => {
      const el = document.getElementById(l.id)
      if (el) io.observe(el)
    })
    return () => {
      window.removeEventListener('scroll', on)
      io.disconnect()
    }
  }, [])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? 'py-3' : 'py-5'}`}>
      <nav aria-label="Main" className={`container-site flex items-center justify-between rounded-full transition-all duration-500 ${scrolled ? 'glass !px-4 py-2 sm:!px-5' : ''}`}>
        <a href="#top" onClick={anchor('top')} className="group flex items-center gap-2.5" aria-label="Back to top">
          <svg width="26" height="26" viewBox="0 0 64 64" aria-hidden>
            <defs>
              <linearGradient id="navg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#00E5FF" />
                <stop offset="1" stopColor="#8067FF" />
              </linearGradient>
            </defs>
            <path d="M32 9 L51 16 V31 C51 43 42.5 51 32 55 C21.5 51 13 43 13 31 V16 Z" fill="none" stroke="url(#navg)" strokeWidth="4" />
          </svg>
          <span className="font-display text-[11.5px] font-semibold tracking-[0.12em] text-snow sm:text-[13px] sm:tracking-[0.18em]">CHOUROUK<span className="text-mute"> · </span>CHEDLY</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={anchor(l.id)}
                className={`relative rounded-full px-3.5 py-2 text-[13px] transition-colors ${active === l.id ? 'text-snow' : 'text-mute hover:text-snow'}`}
              >
                {active === l.id && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-white/[0.06]" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                <span className="relative">{l.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href={site.cv} download className="hidden items-center gap-2 rounded-full border border-cyan/40 px-4 py-2 text-[13px] text-snow transition hover:bg-cyan/10 sm:inline-flex">
            <Icon.Download width={15} height={15} /> CV
          </a>
          <button className="rounded-full p-2.5 text-snow lg:hidden" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu" aria-label="Toggle menu">
            {open ? <Icon.Close /> : <Icon.Menu />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="container-site mt-3 lg:hidden"
          >
            <ul className="glass rounded-3xl p-3">
              {links.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    onClick={(e) => {
                      setOpen(false)
                      anchor(l.id)(e)
                    }}
                    className="flex items-center justify-between rounded-2xl px-4 py-3.5 text-snow/90 hover:bg-white/5"
                  >
                    {l.label} <Icon.Arrow width={16} className="text-cyan" />
                  </a>
                </li>
              ))}
              <li>
                <a href={site.cv} download className="mt-1 flex items-center gap-2 rounded-2xl px-4 py-3.5 text-cyan">
                  <Icon.Download width={16} /> Download CV
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
