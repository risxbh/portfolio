import { useEffect } from 'react'

/** Where to land for a section: pinned scenes land part-way in (data-jump), others just below the header. */
export function landingTop(el: HTMLElement) {
  const top = el.getBoundingClientRect().top + window.scrollY
  const jump = el.dataset.jump
  if (jump !== undefined) return Math.round(top + Math.max(0, el.offsetHeight - window.innerHeight) * parseFloat(jump))
  return Math.max(0, Math.round(top - 84))
}

let busy = false

/** Fade to the blueprint, jump straight to the section, fade back. No long smooth scroll through every scene. */
export function warpTo(el: HTMLElement, label: string) {
  const top = landingTop(el)
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const overlay = document.getElementById('warp')
  const land = () => {
    window.scrollTo({ top, behavior: 'instant' as ScrollBehavior })
    history.replaceState(null, '', el.id === 'top' ? location.pathname : `#${el.id}`)
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
    el.focus({ preventScroll: true })
  }
  if (reduce || !overlay) return land()
  if (busy) return
  busy = true
  const text = overlay.querySelector('.warp-label')
  if (text) text.textContent = label
  overlay.classList.add('on')
  window.setTimeout(() => {
    land()
    window.setTimeout(() => { overlay.classList.remove('on'); busy = false }, 120)
  }, 340)
}

/** Route every in-page link (header, menu, chips, footer, back to top) through warpTo. */
export function useWarpLinks() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null
      if (!a) return
      const id = a.getAttribute('href')!.slice(1)
      const el = id ? document.getElementById(id) : null
      if (!el) return
      e.preventDefault()
      const label = (a.getAttribute('aria-label') || a.textContent || '').replace(/\s+/g, ' ').trim()
      warpTo(el, id === 'top' ? 'Back to the top' : label)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])
}
