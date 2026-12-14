import { useEffect, useRef } from 'react'

/** Fades children of the ref'd element in as they scroll into view. */
export function useScrollReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  useEffect(() => {
    const root = ref.current
    if (!root) return
    const items = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'))
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      items.forEach((el) => el.classList.add('is-visible'))
      return
    }
    items.forEach((el) => el.classList.add('reveal'))
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        const el = e.target as HTMLElement
        const idx = Array.from(el.parentElement?.children ?? []).indexOf(el)
        el.style.transitionDelay = e.isIntersecting ? `${idx * 220}ms` : '0ms'
        el.classList.toggle('is-visible', e.isIntersecting)
      })
    }, { threshold: 0.15, rootMargin: '0px 0px -80px 0px' })
    items.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return ref
}
