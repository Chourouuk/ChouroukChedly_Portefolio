import type Lenis from 'lenis'

let lenis: Lenis | null = null
export const setLenis = (l: Lenis | null) => (lenis = l)
export const getLenis = () => lenis

export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  if (lenis) lenis.scrollTo(el, { offset: -70, duration: 1.4 })
  else el.scrollIntoView({ behavior: 'smooth' })
}

/** onClick handler for in-page anchor links */
export function anchor(id: string) {
  return (e: React.MouseEvent) => {
    e.preventDefault()
    if (location.hash.startsWith('#/')) history.pushState(null, '', location.pathname + location.search)
    window.dispatchEvent(new Event('hashchange'))
    requestAnimationFrame(() => scrollToId(id))
  }
}
