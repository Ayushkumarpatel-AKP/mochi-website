import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from '../lib/gsap'

/** Lenis inertial scroll, driven by GSAP's ticker so ScrollTrigger and Lenis share one clock. Off under reduced motion. */
export function useSmoothScroll() {
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh()
    document.fonts?.ready.then(refresh)
    addEventListener('load', refresh)
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => removeEventListener('load', refresh)

    const lenis = new Lenis({ lerp: 0.12, anchors: { offset: -72 } })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t: number) => lenis.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      removeEventListener('load', refresh)
    }
  }, [])
}
