import { RenameDemo } from '../demos/RenameDemo'
import { Sticker } from '../Mascot'
import { Reveal } from '../components/Reveal'

export function RenameSection() {
  return (
    <section className="band band--yolk" id="rename">
      <div className="container split">
        <Reveal className="split-copy">
          <h2>IMG_4821 becomes beach-sunset.</h2>
          <p className="lead">Smart rename looks at each picture, writes a clear name for it, shows the preview and keeps an undo.</p>
          <Sticker id="t02" className="inline-sticker" />
        </Reveal>
        <Reveal className="demo-wrap" delay={0.1}><RenameDemo /></Reveal>
      </div>
    </section>
  )
}
