import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Loader from './components/Loader'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import CaseStudy from './components/CaseStudy'
import Journey from './components/Journey'
import Opportunities from './components/Opportunities'
import Contact from './components/Contact'
import { site } from './data/site'
import { anchor, getLenis, setLenis } from './lib/scroll'
import { Icon } from './components/ui'

gsap.registerPlugin(ScrollTrigger)

const readSlug = () => {
  const m = location.hash.match(/^#\/projects\/([\w-]+)/)
  return m ? m[1] : null
}

function Footer() {
  return (
    <footer className="border-t hairline">
      <div className="container-site flex flex-col items-start justify-between gap-6 py-10 text-[13px] text-mute md:flex-row md:items-center">
        <div>
          <div className="font-display font-semibold tracking-[0.18em] text-snow">CHOUROUK CHEDLY</div>
          <div className="mt-1">Cybersecurity &amp; Cloud Computing Engineering Student · {site.location}</div>
        </div>
        <div className="flex items-center gap-2">
          <a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-full border border-white/10 p-2.5 transition hover:border-cyan/50 hover:text-cyan"><Icon.Linkedin /></a>
          <a href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-full border border-white/10 p-2.5 transition hover:border-cyan/50 hover:text-cyan"><Icon.Github /></a>
          <a href={`mailto:${site.email}`} aria-label="Email" className="rounded-full border border-white/10 p-2.5 transition hover:border-cyan/50 hover:text-cyan"><Icon.Mail /></a>
          <a href="#top" onClick={anchor('top')} className="ml-3 font-mono text-[11px] tracking-[0.2em] hover:text-snow">BACK TO TOP ↑</a>
        </div>
      </div>
      <div className="container-site pb-8 font-mono text-[10.5px] text-mute/60">© {new Date().getFullYear()} Chourouk Chedly — designed &amp; built with React, Three.js and care.</div>
    </footer>
  )
}

export default function App() {
  const [ready, setReady] = useState(false)
  const [slug, setSlug] = useState<string | null>(readSlug)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true })
    setLenis(lenis)
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t: number) => lenis.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      setLenis(null)
    }
  }, [])

  useEffect(() => {
    const on = () => setSlug(readSlug())
    window.addEventListener('hashchange', on)
    window.addEventListener('popstate', on)
    return () => {
      window.removeEventListener('hashchange', on)
      window.removeEventListener('popstate', on)
    }
  }, [])

  useEffect(() => {
    const l = getLenis()
    if (slug) l?.stop()
    else l?.start()
  }, [slug])

  const open = useCallback((s: string) => {
    if (readSlug() === s) return
    history.pushState(null, '', `#/projects/${s}`)
    setSlug(s)
  }, [])

  const close = useCallback(() => {
    if (history.state === null && readSlug()) history.pushState(null, '', location.pathname + location.search)
    setSlug(null)
    requestAnimationFrame(() => document.getElementById('projects')?.scrollIntoView({ block: 'start' }))
  }, [])

  return (
    <div className="noise">
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-cyan focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <Loader onDone={useCallback(() => setReady(true), [])} />
      <Nav />
      <main>
        <Hero ready={ready} />
        <About />
        <Skills />
        <Projects onOpen={open} />
        <Journey />
        <Opportunities />
        <Contact />
      </main>
      <Footer />
      <AnimatePresence>{slug && <CaseStudy key="cs" slug={slug} onClose={close} onOpen={open} />}</AnimatePresence>
    </div>
  )
}
