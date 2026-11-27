import { motion, type Variants } from 'framer-motion'
import type { ReactNode, SVGProps } from 'react'

export const ease = [0.16, 1, 0.3, 1] as const

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.9, ease, delay: i * 0.08 } }),
}

export function Reveal({ children, i = 0, className = '' }: { children: ReactNode; i?: number; className?: string }) {
  return (
    <motion.div className={className} variants={fadeUp} custom={i} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}>
      {children}
    </motion.div>
  )
}

export function SectionHeader({ index, eyebrow, title, intro }: { index: string; eyebrow: string; title: ReactNode; intro?: ReactNode }) {
  return (
    <div className="mb-14 grid gap-6 md:mb-20 md:grid-cols-12">
      <Reveal className="md:col-span-12">
        <div className="flex items-center gap-4">
          <span className="font-mono text-[11px] text-mute">{index}</span>
          <span className="h-px w-10 bg-gradient-to-r from-cyan to-transparent" />
          <span className="eyebrow">{eyebrow}</span>
        </div>
      </Reveal>
      <Reveal i={1} className="md:col-span-7">
        <h2 className="h-section">{title}</h2>
      </Reveal>
      {intro && (
        <Reveal i={2} className="self-end md:col-span-5">
          <p className="text-[15px] leading-relaxed text-mute md:text-base">{intro}</p>
        </Reveal>
      )}
    </div>
  )
}

type IP = SVGProps<SVGSVGElement>
const base = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true }

export const Icon = {
  Arrow: (p: IP) => (<svg {...base} {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>),
  ArrowUpRight: (p: IP) => (<svg {...base} {...p}><path d="M7 17 17 7M8 7h9v9" /></svg>),
  Download: (p: IP) => (<svg {...base} {...p}><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>),
  Mail: (p: IP) => (<svg {...base} {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>),
  Pin: (p: IP) => (<svg {...base} {...p}><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></svg>),
  Github: (p: IP) => (<svg {...base} {...p}><path d="M9 19c-4 1.3-4-2-6-2.5m12 4.5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" /></svg>),
  Linkedin: (p: IP) => (<svg {...base} {...p}><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" /></svg>),
  Shield: (p: IP) => (<svg {...base} {...p}><path d="M12 3 5 6v6c0 4.5 3 7.7 7 9 4-1.3 7-4.5 7-9V6l-7-3Z" /><path d="m9 12 2 2 4-4" /></svg>),
  Cloud: (p: IP) => (<svg {...base} {...p}><path d="M7 18a4 4 0 0 1-.6-8 6 6 0 0 1 11.4 1.5A3.3 3.3 0 0 1 17.5 18Z" /></svg>),
  Network: (p: IP) => (<svg {...base} {...p}><rect x="9" y="3" width="6" height="5" rx="1" /><rect x="3" y="16" width="6" height="5" rx="1" /><rect x="15" y="16" width="6" height="5" rx="1" /><path d="M12 8v4M6 16v-2h12v2" /></svg>),
  Pipeline: (p: IP) => (<svg {...base} {...p}><circle cx="5" cy="12" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="19" cy="12" r="2" /><path d="M7 12h3M14 12h3" /></svg>),
  Search: (p: IP) => (<svg {...base} {...p}><circle cx="11" cy="11" r="6" /><path d="m20 20-4.5-4.5" /></svg>),
  Close: (p: IP) => (<svg {...base} {...p}><path d="M6 6l12 12M18 6 6 18" /></svg>),
  Menu: (p: IP) => (<svg {...base} {...p}><path d="M4 8h16M4 16h16" /></svg>),
  Globe: (p: IP) => (<svg {...base} {...p}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" /></svg>),
  Calendar: (p: IP) => (<svg {...base} {...p}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>),
  Clock: (p: IP) => (<svg {...base} {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>),
  Plane: (p: IP) => (<svg {...base} {...p}><path d="M21 3 10 14M21 3l-6.5 18-4.5-7-7-4.5L21 3Z" /></svg>),
  Check: (p: IP) => (<svg {...base} {...p}><path d="m5 12 4.5 4.5L19 7" /></svg>),
}
