import './donut.css'
import type { KeyboardEvent } from 'react'

export type Slice = { id: string; label: string }

const C = 150
const R1 = 144
const R0 = 64
const GAP = 0.035

const pt = (r: number, a: number) => `${(C + r * Math.cos(a)).toFixed(2)} ${(C + r * Math.sin(a)).toFixed(2)}`

function wedge(i: number, n: number) {
  const step = (Math.PI * 2) / n
  const a0 = -Math.PI / 2 + i * step + GAP
  const a1 = -Math.PI / 2 + (i + 1) * step - GAP
  const big = a1 - a0 > Math.PI ? 1 : 0
  const mid = (a0 + a1) / 2
  const rm = (R0 + R1) / 2
  return {
    d: `M ${pt(R1, a0)} A ${R1} ${R1} 0 ${big} 1 ${pt(R1, a1)} L ${pt(R0, a1)} A ${R0} ${R0} 0 ${big} 0 ${pt(R0, a0)} Z`,
    x: C + rm * Math.cos(mid),
    y: C + rm * Math.sin(mid),
    tx: Math.cos(mid) * 9,
    ty: Math.sin(mid) * 9,
  }
}

type Props = {
  slices: Slice[]
  /** The slice that is lit (by the script, or the pointer) */
  hot?: string | null
  open?: boolean
  hole?: string
  holeSub?: string
  label: string
  onHot?: (id: string | null) => void
  onPick?: (id: string) => void
  onHub?: () => void
  /** Prefix for data-target names, so a stage script can aim at a slice */
  targetPrefix?: string
  className?: string
}

/** Mochi's donut toolbar: ring of slices around a hole that names the lit one. */
export function Donut({ slices, hot = null, open = true, hole, holeSub, label, onHot, onPick, onHub, targetPrefix, className }: Props) {
  const n = slices.length
  const key = (id: string) => (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onPick?.(id)
    }
  }
  const lit = slices.find((s) => s.id === hot)
  return (
    <svg className={`dn ${className ?? ''}`} viewBox="0 0 300 300" role="group" aria-label={label} data-open={open}>
      {slices.map((s, i) => {
        const w = wedge(i, n)
        return (
          <g
            key={s.id}
            className="dn-slice"
            style={{ ['--i' as string]: i, ['--tx' as string]: `${w.tx.toFixed(1)}px`, ['--ty' as string]: `${w.ty.toFixed(1)}px` }}
            data-hot={hot === s.id || undefined}
            data-target={targetPrefix ? `${targetPrefix}${s.id}` : undefined}
            data-cursor="pointer"
            role="button"
            tabIndex={onPick ? 0 : -1}
            aria-label={s.label}
            onPointerEnter={() => onHot?.(s.id)}
            onPointerLeave={() => onHot?.(null)}
            onFocus={() => onHot?.(s.id)}
            onBlur={() => onHot?.(null)}
            onClick={() => onPick?.(s.id)}
            onKeyDown={key(s.id)}
          >
            <path d={w.d} />
            <text x={w.x} y={w.y} textAnchor="middle" dominantBaseline="central">
              {s.label}
            </text>
          </g>
        )
      })}
      <g className="dn-hub" onClick={onHub} role={onHub ? 'button' : undefined} tabIndex={onHub ? 0 : undefined} aria-label={onHub ? 'Flip the donut' : undefined} onKeyDown={onHub ? (e) => (e.key === 'Enter' || e.key === ' ') && onHub() : undefined}>
        <circle cx={C} cy={C} r={R0 - 8} />
        <text x={C} y={holeSub ? C - 7 : C} textAnchor="middle" dominantBaseline="central" className="dn-hole">
          {lit?.label ?? hole}
        </text>
        {holeSub && (
          <text x={C} y={C + 15} textAnchor="middle" dominantBaseline="central" className="dn-hole-sub">
            {holeSub}
          </text>
        )}
      </g>
    </svg>
  )
}
