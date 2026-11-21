import { useEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Check, FileText, GripHorizontal } from 'lucide-react'
import { Donut, type Slice } from './Donut'
import { stickerUrl } from './Mascot'
import './donutlab.css'

// An interactive donut: drag a file (or click it) onto the ring, pick a slice,
// get a result. The hub shows the file, slices pop outward, the ring flips for
// the tools, and Mochi cheers when something is picked.

const FRONT: Record<string, Slice[]> = {
  Video: ['Discord', 'WhatsApp', 'Compress', 'To GIF', 'Mute', 'Cut a clip', 'AI'].map((l) => ({ id: l, label: l })),
  Image: ['Resize', 'Under 1 MB', 'No metadata', 'Watermark', 'Long image', 'Blur', 'AI'].map((l) => ({ id: l, label: l })),
  PDF: ['To Word', 'To Excel', 'To slides', 'To Markdown', 'Protect', 'Unlock', 'Keep pages'].map((l) => ({ id: l, label: l })),
}
const BACK: Slice[] = ['Annotate', 'PDF pages', 'Perspective', 'Sheets', 'Remove bg', 'Erase', 'Duplicates'].map((l) => ({ id: l, label: l }))

const NOTE: Record<string, string> = {
  Annotate: 'Arrows, text, pixelate and blur on any picture.',
  'PDF pages': 'Reorder, rotate and delete pages.',
  Perspective: 'Straighten a photographed page.',
  Sheets: 'A print studio for spreadsheets.',
  'Remove bg': 'Cut the background out of a photo.',
  Erase: 'Paint over what should not be there.',
  Duplicates: 'Find the copies you already have.',
}

const FILES = [
  { kind: 'Video', name: 'goa-trip', ext: 'mov', thumb: 'p4' },
  { kind: 'Image', name: 'beach-sunset', ext: 'jpg', thumb: 'p1' },
  { kind: 'PDF', name: 'invoice-march', ext: 'pdf', thumb: '' },
]
const base = import.meta.env.BASE_URL
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export function DonutLab({ intro }: { intro?: ReactNode }) {
  const reduce = useReducedMotion()
  const [kind, setKind] = useState('Video')
  const [back, setBack] = useState(false)
  const [hot, setHot] = useState<string | null>(null)
  const [done, setDone] = useState<{ text: string; sub: string } | null>(null)
  const [drop, setDrop] = useState(0)
  const [touched, setTouched] = useState(false)
  const [cheer, setCheer] = useState(false)
  const [over, setOver] = useState(false)
  const ringRef = useRef<HTMLDivElement>(null)
  const timers = useRef<number[]>([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const file = FILES.find((f) => f.kind === kind)!
  const slices = back ? BACK : FRONT[kind]

  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms))
  const takeFile = (k: string) => {
    setKind(k)
    setBack(false)
    setDone(null)
    setHot(null)
    setDrop((n) => n + 1)
    setTouched(true)
  }
  const flip = () => {
    setBack((b) => !b)
    setHot(null)
    setDone(null)
    setTouched(true)
  }
  const pick = (id: string) => {
    setTouched(true)
    setCheer(true)
    later(() => setCheer(false), 1900)
    setDone(
      back
        ? { text: id, sub: NOTE[id] }
        : { text: `${file.name}-${slug(id)}.${file.kind === 'PDF' ? (id === 'To Word' ? 'docx' : id === 'To Excel' ? 'xlsx' : id === 'To slides' ? 'pptx' : id === 'To Markdown' ? 'md' : 'pdf') : file.ext === 'mov' && id === 'To GIF' ? 'gif' : file.ext}`, sub: 'Saved next to the original' },
    )
    later(() => setDone(null), 3600)
  }
  const inRing = (x: number, y: number) => {
    const r = ringRef.current?.getBoundingClientRect()
    if (!r) return false
    const dx = x - (r.left + r.width / 2)
    const dy = y - (r.top + r.height / 2)
    return Math.hypot(dx, dy) < r.width * 0.6
  }

  return (
    <div className="dy">
      <header className="dy-head">{intro}</header>

      <div className="dy-stage" data-over={over}>
        <div className="dy-col dy-files" role="group" aria-label="Files to try">
          <p className="dy-label"><GripHorizontal size={18} aria-hidden /> {touched ? 'Pick another file' : 'Drag a file onto the donut'}</p>
          {FILES.map((f) => (
            <motion.button
              key={f.kind}
              type="button"
              className="dz-file dy-file"
              data-on={f.kind === kind && !back}
              drag={!reduce}
              dragSnapToOrigin
              dragElastic={0.5}
              whileHover={reduce ? undefined : { x: 4 }}
              whileDrag={{ scale: 1.08, rotate: 3, zIndex: 30, boxShadow: 'var(--shadow-card)' }}
              onDrag={(_, i) => setOver(inRing(i.point.x - window.scrollX, i.point.y - window.scrollY))}
              onDragEnd={(_, i) => {
                setOver(false)
                if (inRing(i.point.x - window.scrollX, i.point.y - window.scrollY)) takeFile(f.kind)
              }}
              onClick={() => takeFile(f.kind)}
              aria-pressed={f.kind === kind && !back}
            >
              {f.thumb ? <img src={`${base}photos/${f.thumb}.jpg`} alt="" width={44} height={44} draggable={false} /> : <span className="dz-doc"><FileText size={22} /></span>}
              <span className="dz-file-t"><b>{f.name}.{f.ext}</b><i>{f.kind}</i></span>
            </motion.button>
          ))}
        </div>

        <div className="dy-center">
          <span className="dz-orbit dz-orbit--a" aria-hidden="true"><i /><i /></span>
          <div className="dz-ring" ref={ringRef}>
            <div className="dz-turn" key={`${drop}-${back ? 'b' : kind}`} data-flip={back}>
              <Donut
                slices={slices}
                hot={hot}
                hole={back ? 'Tools' : kind}
                holeSub={back ? 'click to flip' : `${file.name}.${file.ext}`}
                label={back ? 'Mochi donut, back face' : `Mochi donut for ${file.name}.${file.ext}`}
                onHot={setHot}
                onPick={pick}
                onHub={flip}
              />
            </div>
          </div>
          <AnimatePresence>
            {done && (
              <motion.div
                key={done.text}
                className="dz-toast"
                role="status"
                initial={reduce ? false : { opacity: 0, y: 24, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 320, damping: 22 }}
              >
                <span className="dz-tick"><Check size={16} strokeWidth={3.5} /></span>
                <span><b>{done.text}</b><i>{done.sub}</i></span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="dy-col dy-tips">
          <ul aria-label="Shortcuts">
            <li><span><kbd>Alt</kbd><kbd>D</kbd></span> opens it anywhere</li>
            <li><span><kbd>Shift</kbd></span> and drag in Explorer</li>
            <li><span><kbd>Tab</kbd></span> flips it</li>
          </ul>
          <button type="button" className="dz-flip" aria-pressed={back} onClick={flip}>{back ? 'Back to the file' : 'Flip for the tools'}</button>
        </div>

        <img key={cheer ? 'm04' : 'm06'} className="dy-pet" src={stickerUrl(cheer ? 'm04' : 'm06')} alt="" width={150} decoding="async" draggable={false} />
      </div>
    </div>
  )
}
