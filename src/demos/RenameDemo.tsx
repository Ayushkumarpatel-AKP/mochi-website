import { Button, Stage, Text, Window, type Act } from '../kit'
import { ArrowRight, Check, Undo2 } from 'lucide-react'
import './rename.css'

// Smart rename, as it works: Mochi reads each picture (a scan line crosses the
// photo), types a clear name beside it, ticks the row and moves to the next.
// Undo appears where the click was.

const base = import.meta.env.BASE_URL
const FILES = [
  { old: 'IMG_4821.jpg', name: 'beach-sunset.jpg', photo: 'p1' },
  { old: 'IMG_4822.jpg', name: 'prawn-curry-dinner.jpg', photo: 'p2' },
  { old: 'IMG_4830.jpg', name: 'fish-market.jpg', photo: 'p3' },
  { old: 'DSC00417.jpg', name: 'night-train.jpg', photo: 'p4' },
]

type S = { scan: number; typed: number; done: number; undo: boolean }
const initial: S = { scan: -1, typed: 0, done: 0, undo: false }
const poster: S = { scan: -1, typed: 0, done: FILES.length, undo: true }

async function script(a: Act<S>) {
  await a.wait(900)
  await a.move('go')
  await a.wait(300)
  await a.click()
  for (let i = 0; i < FILES.length; i++) {
    await a.set({ scan: i, typed: 0 })
    await a.wait(650)
    for (let c = 1; c <= FILES[i].name.length; c++) {
      a.put({ typed: c })
      await a.wait(28)
    }
    await a.wait(180)
    await a.set({ scan: -1, done: i + 1 })
    await a.wait(260)
  }
  await a.wait(300)
  await a.set({ undo: true })
  await a.wait(2800)
  await a.set({ undo: false })
  await a.wait(300)
  await a.set({ done: 0, typed: 0 })
  await a.move('rest')
  await a.wait(800)
}

export function RenameDemo() {
  return (
    <Stage width={600} height={400} compact={{ below: 520, width: 358, height: 470 }} initial={initial} poster={poster} script={script} cursor={{ at: { wide: { x: 470, y: 340 }, compact: { x: 250, y: 410 } } }} className="rn">
      {(s) => (
        <Window title="Smart rename" className="rn-win">
          <div className="rn-body">
            <div className="rn-rows">
              {FILES.map((f, i) => {
                const scanning = s.scan === i
                const done = i < s.done
                return (
                  <div className="rn-row" key={f.old} data-scan={scanning} data-done={done}>
                    <span className="rn-photo" data-scan={scanning}>
                      <img src={`${base}photos/${f.photo}.jpg`} alt="" width={44} height={44} draggable={false} />
                      <span className="rn-tick"><Check size={12} strokeWidth={3.5} /></span>
                    </span>
                    <Text className="rn-old">{f.old}</Text>
                    <ArrowRight className="rn-arrow" size={16} aria-hidden />
                    <span className="rn-new" data-on={done || scanning}>
                      {done ? f.name : scanning ? f.name.slice(0, s.typed) : ''}
                      {scanning && <span className="rn-caret" />}
                    </span>
                  </div>
                )
              })}
            </div>
            <div className="rn-foot">
              <Button variant="primary" size="large" data-target="go" className="rn-go">
                {s.scan >= 0 ? 'Reading pictures' : s.done >= FILES.length ? 'Renamed 4 files' : 'Rename 4 files'}
              </Button>
              <Button variant="secondary" size="large" className="rn-undo" data-show={s.undo} icon={<Undo2 size={14} />}>
                Undo
              </Button>
            </div>
          </div>
          <span data-target="rest" className="rn-rest" />
        </Window>
      )}
    </Stage>
  )
}
