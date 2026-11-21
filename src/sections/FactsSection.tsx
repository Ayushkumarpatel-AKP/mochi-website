import { animate, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Reveal } from '../components/Reveal'
import { FACTS } from '../data/content'

/** Counts up to its number the first time it is seen. */
function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLElement>(null)
  const seen = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const reduce = useReducedMotion()
  const [n, setN] = useState(reduce ? to : 0)
  useEffect(() => {
    if (!seen || reduce) return
    const c = animate(0, to, { duration: 1.4, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
  }, [seen, to, reduce])
  return <dt ref={ref} className="font-head text-[clamp(4rem,8vw,8rem)] font-bold leading-none tracking-tighter tabular-nums">{n}</dt>
}

export function FactsSection() {
  return (
    <section className="band band--snow" id="facts">
      <dl className="m-0 mx-auto grid w-full max-w-[1360px] grid-cols-2 gap-y-10 px-4 sm:px-6 lg:grid-cols-4 lg:px-16">
        {FACTS.map(([n, l], i) => (
          <Reveal key={l} delay={i * 0.08} className={`px-4 ${i % 2 === 1 ? 'border-l-[3px] border-mochi-rule' : ''} ${i === 2 ? 'lg:border-l-[3px] lg:border-mochi-rule' : ''}`}>
            <CountUp to={Number(n)} />
            <dd className="m-0 mt-2 max-w-[16ch] text-[length:var(--text-lead)] font-medium">{l}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  )
}
