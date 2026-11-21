import { useEffect, useRef, useState } from 'react'
import { Bot, Clapperboard, FileText, Film, Image as Img, Keyboard, Layers, MessagesSquare, Minimize2, MousePointer2, Pause, Play, Scissors, Search, VolumeX } from 'lucide-react'
import { Donut } from './Donut'
import { Sticker } from './Mascot'
import './toolbars.css'

// The five toolbar styles of Mochi, shown in context: a file is dragged out of a
// folder, the chosen toolbar pops up beside it, and a tool is picked. Each style
// loops on a frame counter (~7 fps for the content, CSS for the motion). Hovering
// the stage, or the Pause button, stops it.

type Style = 'panel' | 'dock' | 'bar' | 'tiles' | 'donut'
const STYLES: { id: Style; name: string; line: string; tips: string[] }[] = [
  { id: 'panel', name: 'Quick Panel', line: 'Your files, a search box, and every tool grouped by kind.', tips: ['Drop files on a tool', 'Type, then Enter'] },
  { id: 'dock', name: 'Dock', line: 'One slim row of big icons with names under them.', tips: ['Press 1 to 7', 'Type to search'] },
  { id: 'bar', name: 'Command Bar', line: 'A wide search bar at the top of the screen, like a launcher.', tips: ['Arrow keys and Enter', 'Favourites when empty'] },
  { id: 'tiles', name: 'Tile Pad', line: 'Big colourful tiles, with a tab for each kind of file.', tips: ['Nothing to read', 'See it, tap it'] },
  { id: 'donut', name: 'Donut', line: 'The classic ring that opens around your pointer.', tips: ['Slices fan out', 'Flip it for tools'] },
]

const TOOLS = [
  { n: 'Discord', i: MessagesSquare },
  { n: 'Compress', i: Minimize2 },
  { n: 'To GIF', i: Clapperboard },
  { n: 'Mute', i: VolumeX },
  { n: 'Cut a clip', i: Scissors },
  { n: 'Merge', i: Layers },
  { n: 'Ask AI', i: Bot },
]
const DONUT = ['Discord', 'WhatsApp', 'Compress', 'To GIF', 'Mute', 'Cut a clip', 'AI'].map((l) => ({ id: l, label: l }))
const TABS = ['Video', 'Image', 'PDF']
const TILES: Record<string, string[]> = {
  Video: ['Discord', 'WhatsApp', 'Compress', 'To GIF', 'Mute', 'Cut a clip'],
  Image: ['Resize', 'Under 1 MB', 'No metadata', 'Watermark', 'Long image', 'Blur'],
  PDF: ['To Word', 'To Excel', 'To slides', 'Protect', 'Unlock', 'Keep pages'],
}
const RESULTS = ['Compress video', 'Compress audio', 'Compress PDF', 'Compress image']
const QUERY = 'compress'
const FILES = [
  { n: 'beach-sunset.jpg', p: 'p1' },
  { n: 'goa-trip.mov', p: 'p4', hot: true },
  { n: 'fish-market.jpg', p: 'p3' },
  { n: 'prawn-curry.jpg', p: 'p2' },
]
const base = import.meta.env.BASE_URL

const clamp = (n: number, a: number, b: number) => Math.max(a, Math.min(b, n))
const LOOP = 72
const APPEAR = 9 // the toolbar pops up once the file has landed

export function ToolbarShowcase() {
  const [style, setStyle] = useState<Style>('panel')
  const [playing, setPlaying] = useState(true)
  const [hover, setHover] = useState(false)
  const [visible, setVisible] = useState(false)
  const [f, setF] = useState(APPEAR + 6)
  const root = useRef<HTMLDivElement>(null)
  const reduced = useRef(false)

  useEffect(() => {
    reduced.current = matchMedia('(prefers-reduced-motion: reduce)').matches
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.2 })
    if (root.current) io.observe(root.current)
    return () => io.disconnect()
  }, [])

  const run = playing && !hover && visible && !reduced.current
  useEffect(() => {
    if (!run) return
    const t = window.setInterval(() => setF((n) => n + 1), 140)
    return () => clearInterval(t)
  }, [run])

  useEffect(() => {
    if (run && f > 0 && f % LOOP === 0) setStyle((s) => STYLES[(STYLES.findIndex((x) => x.id === s) + 1) % STYLES.length].id)
  }, [f, run])

  const pick = (id: Style) => {
    setStyle(id)
    setF(0)
  }
  const cur = STYLES.find((s) => s.id === style)!
  const t = f % LOOP
  const shown = t >= APPEAR
  const k = t - APPEAR
  const dragP = clamp(t / (APPEAR - 1), 0, 1)

  return (
    <div className="tb" ref={root}>
      <div className="tb-list" role="tablist" aria-label="Toolbar style">
        {STYLES.map((s, i) => (
          <button key={s.id} role="tab" aria-selected={s.id === style} className="tb-card" onClick={() => pick(s.id)}>
            <b className="tb-num num">{i + 1}</b>
            <span className="tb-name">{s.name}</span>
            <span className="tb-desc">{s.line}</span>
            {s.id === style && <i className="tb-fill" data-run={run} key={`${style}-${Math.floor(f / LOOP)}`} />}
          </button>
        ))}
        <button className="tb-pause" onClick={() => setPlaying((p) => !p)} aria-pressed={!playing} aria-label={playing ? 'Pause the demo' : 'Play the demo'}>
          {playing ? <Pause size={16} /> : <Play size={16} />}
          {playing ? 'Pause' : 'Play'}
        </button>
      </div>

      <div className="tb-right">
        <div className="tb-stage" onPointerEnter={() => setHover(true)} onPointerLeave={() => setHover(false)} onFocus={() => setHover(true)} onBlur={() => setHover(false)} data-style={style}>
          <div className="tb-wall" aria-hidden="true" />
          <div className="tb-folder" aria-hidden="true">
            <div className="tb-folder-bar"><span /><span /><span /><em>Downloads</em></div>
            {FILES.map((x) => (
              <div key={x.n} className="tb-file" data-hot={x.hot && t >= 2}>
                <img src={`${base}photos/${x.p}.jpg`} alt="" width={28} height={28} draggable={false} />
                {x.n}
              </div>
            ))}
          </div>
          {!shown && (
            <div className="tb-ghost" style={{ ['--p' as string]: dragP }} aria-hidden="true">
              <Film size={14} /> goa-trip.mov
              <MousePointer2 className="tb-pointer" size={22} />
            </div>
          )}
          <Sticker id="m08" className="tb-pet" />

          {shown && style === 'panel' && (
            <div className="tb-panel" key="panel">
              <div className="tb-files"><FileText size={14} /> goa-trip.mov <i>1 file</i></div>
              <div className="tb-search"><Search size={14} /> Search tools</div>
              <p className="tb-grp">Fits your file</p>
              {TOOLS.slice(0, 4).map((x, i) => (
                <div key={x.n} className="tb-item" data-hot={Math.floor(k / 8) % 4 === i}>
                  <x.i size={16} /> {x.n}
                </div>
              ))}
              <p className="tb-grp">Video</p>
              <div className="tb-item"><Scissors size={16} /> Cut a clip</div>
            </div>
          )}

          {shown && style === 'dock' && (
            <div className="tb-dockwrap" key="dock">
              <div className="tb-dock">
                {TOOLS.map((x, i) => {
                  const at = Math.floor(k / 8) % TOOLS.length
                  const d = Math.abs(i - at)
                  return (
                    <div key={x.n} className="tb-dockitem" data-near={d === 0 ? 'on' : d === 1 ? 'next' : undefined}>
                      <span className="tb-ico" data-i={i}><x.i size={26} /></span>
                      <em>{x.n}</em>
                      <kbd className="tb-key num">{i + 1}</kbd>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {shown && style === 'bar' && (
            <div className="tb-barwrap" key="bar">
              <div className="tb-bar">
                <Search size={20} />
                <span className="tb-typed">{QUERY.slice(0, clamp(Math.floor((k - 4) / 2), 0, QUERY.length)) || <i>Type a tool or a sentence</i>}<span className="tb-caret" /></span>
                <kbd>Enter</kbd>
              </div>
              {k > 20 && (
                <div className="tb-results">
                  {RESULTS.map((r, i) => (
                    <div key={r} className="tb-item" data-hot={k > 30 && clamp(Math.floor((k - 30) / 8), 0, 3) === i}>
                      {i === 0 ? <Film size={16} /> : i === 1 ? <Clapperboard size={16} /> : i === 2 ? <FileText size={16} /> : <Img size={16} />} {r}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {shown && style === 'tiles' && (
            <div className="tb-pad" key="tiles">
              <div className="tb-padtabs">
                {TABS.map((x, i) => (
                  <span key={x} data-on={Math.floor(k / 22) % 3 === i}>{x}</span>
                ))}
              </div>
              <div className="tb-tilegrid" key={TABS[Math.floor(k / 22) % 3]}>
                {TILES[TABS[Math.floor(k / 22) % 3]].map((x, i) => (
                  <div key={x} className="tb-tile" data-i={i} data-hot={Math.floor(k / 4) % 6 === i} style={{ ['--k' as string]: i }}>
                    {x}
                  </div>
                ))}
              </div>
            </div>
          )}

          {shown && style === 'donut' && (
            <div className="tb-donut" key="donut">
              <Donut slices={DONUT} hot={DONUT[Math.floor(k / 8) % DONUT.length].id} hole="1 file" holeSub="pick a tool" label="Mochi donut" />
            </div>
          )}
        </div>

        <div className="tb-tips" role="status">
          <p className="tb-line">{cur.line}</p>
          <ul>
            {cur.tips.map((x) => (
              <li key={x}><Keyboard size={16} aria-hidden /> {x}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
