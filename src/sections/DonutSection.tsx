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
                <h2>Drop a file. See what it can become.</h2>
                <p className="lead">Every kind of file gets its own slices. Flip it over for the tools.</p>
              </>
            }
          />
        </Reveal>
      </div>
    </section>
  )
}
