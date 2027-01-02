import { useEffect } from 'react'

// Scroll-reveal for a page under `.vl`. SSR-safe: the hiding rules are scoped
// to `.vl-animate`, a class added here on the client only, so the page renders
// fully visible without JS and for reduced-motion users. Elements with
// `data-reveal` get `is-in` once they scroll into view.
export function useReveal(): void {
  useEffect(() => {
    if (typeof window === 'undefined') return
    const root = document.querySelector('.vl')
    if (!root) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // What the reader can already see stays as it is. Hiding it now, only to fade
    // it back in, would make the page blink as it loads.
    const blocks = [...root.querySelectorAll('[data-reveal]')]
    const fold = window.innerHeight * 0.85
    for (const el of blocks) {
      const { top, bottom } = el.getBoundingClientRect()
      if (top < fold && bottom > 0) el.classList.add('is-in')
    }
    root.classList.add('vl-animate')
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            observer.unobserve(entry.target)
          }
        }
      },
      // The bottom 15% of the screen doesn't count, so a heading that only
      // peeks in at page load still fades in once the reader scrolls.
      { threshold: 0.16, rootMargin: '0px 0px -15% 0px' },
    )
    blocks.filter((el) => !el.classList.contains('is-in')).forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}
