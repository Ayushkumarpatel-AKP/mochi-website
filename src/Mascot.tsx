import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'

const base = import.meta.env.BASE_URL
export const stickerUrl = (id: string) => `${base}stickers/${id}.png`
export const brandUrl = (f: string) => `${base}brand/${f}`

type Props = { id: string; className?: string; width?: number }

/** A decorative mascot sticker. It floats on its own; the animation is CSS and stops under reduced motion. */
export function Sticker({ id, className = '', width }: Props) {
  return <img className={`sticker ${className}`} src={stickerUrl(id)} alt="" width={width} decoding="async" draggable={false} />
}

/** A mascot that cheers when you click it: it cycles through a few moods with a squish. */
export function Pet({ moods, className = '', label }: { moods: string[]; className?: string; label: string }) {
  const [i, setI] = useState(0)
  const [pop, setPop] = useState(0)
  return (
    <button
      type="button"
      className={`pet ${className}`}
      aria-label={label}
      onClick={() => {
        setI((n) => (n + 1) % moods.length)
        setPop((n) => n + 1)
      }}
    >
      <img key={pop} className="pet-img" src={stickerUrl(moods[i])} alt="" decoding="async" draggable={false} />
    </button>
  )
}

export function Sparkle({ className = '' }: { className?: string }) {
  return (
    <svg className={`spark ${className}`} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M12 1.5c.7 5.6 4.9 9.8 10.5 10.5-5.6.7-9.8 4.9-10.5 10.5C11.3 16.9 7.1 12.7 1.5 12 7.1 11.3 11.3 7.1 12 1.5Z" />
    </svg>
  )
}

export function Dashes({ className = '' }: { className?: string }) {
  return (
    <svg className={`dashes ${className}`} viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <path d="M6 30 14 22M18 14 22 4M28 20l10-4" fill="none" strokeWidth="4" strokeLinecap="round" />
    </svg>
  )
}

/** Mochi bouncing at 60 fps: one clean still, animated with squash and stretch (a hop, a squashed landing, a small wobble). */
export function BounceMochi({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion()
  return (
    <motion.img
      className={`bounce ${className}`}
      src={brandUrl('mochi-happy.png')}
      alt=""
      width={288}
      height={286}
      decoding="async"
      draggable={false}
      style={{ transformOrigin: '50% 100%', willChange: 'transform' }}
      animate={reduce ? undefined : { y: [0, 0, -30, -34, 0, 0], scaleX: [1, 1.07, 0.97, 0.97, 1.09, 1], scaleY: [1, 0.9, 1.05, 1.05, 0.88, 1], rotate: [0, 0, -3, 3, 0, 0] }}
      transition={{ duration: 1.7, ease: 'easeInOut', times: [0, 0.18, 0.45, 0.62, 0.82, 1], repeat: Infinity, repeatDelay: 0.3 }}
      whileHover={reduce ? undefined : { scale: 1.06 }}
    />
  )
}
