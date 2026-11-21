import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'
import { stickerUrl } from '../Mascot'

// A pinned horizontal strip: scrolling down slides Mochi's stickers sideways (GSAP ScrollTrigger).
// Under 900px, or with reduced motion, it is a plain swipeable row instead.

const MOODS: [string, string][] = [
  ['m01', 'Says hello'],
  ['m02', 'Converts anything'],
  ['m03', 'Opens the donut'],
  ['m06', 'Has an idea'],
  ['m09', 'Reads your file'],
  ['m11', 'Watches a folder'],
  ['m14', 'Translates it'],
  ['m07', 'Stays cool'],
  ['t13', 'Zips it up'],
  ['m15', 'Finishes fast'],
  ['m16', 'Sleeps in the tray'],
]

export function MoodsSection() {
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLUListElement>(null)

  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      const el = root.current
      const tr = track.current
      if (!el || !tr) return
      const dist = () => Math.max(0, tr.scrollWidth - el.clientWidth + 96)
      gsap.to(tr, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: { trigger: el, pin: true, scrub: 0.7, end: () => `+=${dist()}`, invalidateOnRefresh: true, anticipatePin: 1 },
      })
      gsap.utils.toArray<HTMLElement>('[data-mood]').forEach((card, i) => {
        gsap.fromTo(card, { rotate: i % 2 ? 5 : -5, y: i % 2 ? 30 : -30 }, {
          rotate: i % 2 ? -5 : 5,
          y: i % 2 ? -30 : 30,
          ease: 'none',
          scrollTrigger: { trigger: el, scrub: 0.7, start: 'top bottom', end: () => `+=${dist() + window.innerHeight}` },
        })
      })
    })
    return () => mm.revert()
  }, [])

  return (
    <section ref={root} className="flex min-h-[100svh] flex-col justify-center overflow-hidden bg-mochi-yolk py-16 sm:py-20" id="moods" aria-labelledby="moods-title">
      <div className="mx-auto mb-8 w-full max-w-[1360px] px-4 sm:px-6 lg:px-16">
        <h2 id="moods-title" className="max-w-[18ch] font-head text-[length:var(--text-section)] font-bold leading-[1.06] tracking-tight">Meet Mochi, in every mood.</h2>
      </div>
      <ul ref={track} className="m-0 flex w-max list-none items-end gap-8 px-4 pb-6 max-[899px]:w-full max-[899px]:snap-x max-[899px]:overflow-x-auto sm:px-6 lg:px-16">
        {MOODS.map(([id, label]) => (
          <li key={id} data-mood className="grid w-[260px] shrink-0 snap-center justify-items-center gap-4 max-[899px]:w-[220px]">
            <img className="h-[220px] w-auto max-w-none drop-shadow-[0_10px_0_var(--color-shade)]" src={stickerUrl(id)} alt="" loading="lazy" decoding="async" draggable={false} />
            <span className="rounded-full border-2 border-mochi-ink bg-mochi-snow px-4 py-1.5 font-head text-lg font-semibold">{label}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
