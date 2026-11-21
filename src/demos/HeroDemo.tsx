import { Row, Stage, Text, Window, type Act, type Point } from '../kit'
import { Check, FileText, Film, Image as Img, Sheet } from 'lucide-react'
import { Donut, type Slice } from '../Donut'
import './hero.css'

// Hero: a video is dragged out of a folder, the donut opens where it lands,
// a slice is picked, the file comes back sized for Discord.

const SLICES: Slice[] = [
  { id: 'discord', label: 'Discord' },
  { id: 'whatsapp', label: 'WhatsApp' },
  { id: 'compress', label: 'Compress' },
  { id: 'gif', label: 'To GIF' },
  { id: 'mute', label: 'Mute' },
  { id: 'clip', label: 'Cut a clip' },
  { id: 'ai', label: 'AI' },
]

type S = { drag: Point | null; open: boolean; hot: string | null; phase: 'idle' | 'working' | 'done'; progress: number }
const initial: S = { drag: null, open: false, hot: null, phase: 'idle', progress: 0 }
const poster: S = { drag: null, open: true, hot: 'discord', phase: 'done', progress: 100 }

async function script(a: Act<S>) {
  await a.wait(900)
  await a.move('file')
  await a.wait(250)
  await a.drag('drop', (at) => a.put({ drag: at }))
  a.put({ drag: null })
  await a.set({ open: true })
  await a.wait(900)
  await a.move('slice-discord')
  await a.set({ hot: 'discord' })
  await a.wait(350)
  await a.click()
  await a.set({ phase: 'working' })
  for (let i = 0; i <= 100; i += 4) {
    a.put({ progress: i })
    await a.wait(22)
  }
  await a.set({ phase: 'done', open: true })
  await a.move('rest')
  await a.wait(2600)
  await a.set({ open: false, hot: null })
  await a.wait(500)
  await a.set({ ...initial })
}

const FILES = [
  { n: 'invoice-march.pdf', k: 'PDF', i: <FileText size={16} /> },
  { n: 'goa-trip.mov', k: 'Video', i: <Film size={16} />, target: 'file' },
  { n: 'logo-final.png', k: 'Image', i: <Img size={16} /> },
  { n: 'budget.xlsx', k: 'Sheet', i: <Sheet size={16} /> },
]

export function HeroDemo() {
  return (
    <Stage
      width={720}
      height={420}
      compact={{ below: 520, width: 358, height: 470 }}
      initial={initial}
      poster={poster}
      script={script}
      cursor={{ at: { wide: { x: 560, y: 360 }, compact: { x: 290, y: 420 } } }}
      className="hd"
    >
      {(s, _rect, layout) => (
        <>
          <Window title="Downloads" className="hd-win" receded={s.open}>
            <div className="hd-list">
              {FILES.map((f) => (
                <Row
                  key={f.n}
                  data-target={f.target}
                  data-cursor={f.target ? 'grab' : undefined}
                  selected={!!f.target && (s.drag !== null || s.open)}
                  lead={<span className="hd-ico">{f.i}</span>}
                  title={<Text>{f.n}</Text>}
                  meta={<Text className="hd-kind">{f.k}</Text>}
                />
              ))}
              <Row lead={<span className="hd-ico hd-ico--dim" />} title={<Text filler>notes-from-class.docx</Text>} meta={<Text filler>Doc</Text>} />
              <Row lead={<span className="hd-ico hd-ico--dim" />} title={<Text filler>holiday-photos.zip</Text>} meta={<Text filler>Zip</Text>} />
              <Row lead={<span className="hd-ico hd-ico--dim" />} title={<Text filler>podcast-ep12.mp3</Text>} meta={<Text filler>Audio</Text>} />
            </div>
          </Window>

          <span className="hd-drop" data-target="drop" />

          {s.drag && (
            <div className="hd-ghost" style={{ left: s.drag.x, top: s.drag.y }}>
              <Film size={14} /> goa-trip.mov
            </div>
          )}

          <div className="hd-donut" data-open={s.open}>
            <Donut
              slices={SLICES}
              hot={s.hot}
              open={s.open}
              hole={s.phase === 'idle' ? '1 file' : ''}
              holeSub={s.phase === 'idle' ? 'pick a tool' : undefined}
              label="Mochi donut for one video"
              targetPrefix="slice-"
            />
            <div className="hd-state" data-show={s.phase !== 'idle'}>
              {s.phase === 'done' ? <Check size={22} strokeWidth={3} /> : <span className="hd-pct num">{s.progress}</span>}
            </div>
          </div>

          <div className="hd-toast" data-show={s.phase === 'done'}>
            <span className="hd-toast-tick"><Check size={14} strokeWidth={3} /></span>
            <span>
              <b>goa-trip-discord.mp4</b>
              <i>Saved next to the original</i>
            </span>
          </div>

          <span data-target="rest" className={`hd-rest hd-rest--${layout}`} />
        </>
      )}
    </Stage>
  )
}
