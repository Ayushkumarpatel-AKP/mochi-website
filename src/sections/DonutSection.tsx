import { DonutLab } from '../DonutLab'
import { Reveal } from '../components/Reveal'

const KEYS = [
  [['Alt', 'D'], 'opens it anywhere'],
  [['Shift'], 'and drag in Explorer'],
  [['Tab'], 'flips it'],
] as const

export function DonutSection() {
  return (
    <section className="band band--berry band--tight" id="donut">
      <div className="container">
        <Reveal>
          <DonutLab
            intro={
              <>
                <h2>Drop a file. The donut shows what it can become.</h2>
                <p className="lead">Every kind of file gets its own slices. Flip it over for the tools.</p>
                <ul className="dz-keys" aria-label="Shortcuts">
                  {KEYS.map(([keys, text]) => (
                    <li key={text}>
                      {keys.map((k) => <kbd key={k}>{k}</kbd>)} {text}
                    </li>
                  ))}
                </ul>
              </>
            }
          />
        </Reveal>
      </div>
    </section>
  )
}
