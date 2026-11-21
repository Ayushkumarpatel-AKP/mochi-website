import { DonutLab } from '../DonutLab'
import { Sticker } from '../Mascot'
import { Parallax } from '../components/Parallax'
import { Reveal } from '../components/Reveal'

const KEYS = [
  [['Alt', 'D'], 'opens it anywhere'],
  [['Shift'], 'and drag in Explorer'],
  [['Tab'], 'flips it'],
] as const

export function DonutSection() {
  return (
    <section className="band band--berry" id="donut">
      <Parallax distance={30} className="band-sticker band-sticker--tr"><Sticker id="m03" /></Parallax>
      <div className="container">
        <Reveal className="dz-head">
          <h2>Pick the file. The donut shows what it can become.</h2>
          <p className="lead">Every kind of file gets its own slices. Flip it over for the tools.</p>
          <ul className="dz-keys" aria-label="Shortcuts">
            {KEYS.map(([keys, text]) => (
              <li key={text}>
                {keys.map((k) => <kbd key={k}>{k}</kbd>)} {text}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}><DonutLab /></Reveal>
      </div>
    </section>
  )
}
