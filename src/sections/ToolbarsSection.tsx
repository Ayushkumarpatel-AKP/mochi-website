import { ToolbarShowcase } from '../ToolbarShowcase'
import { Reveal } from '../components/Reveal'

export function ToolbarsSection() {
  return (
    <section className="band band--dark" id="toolbars">
      <div className="container tb-head">
        <Reveal><h2>Five toolbars. Pick the one that fits your hands.</h2></Reveal>
        <Reveal delay={0.08}><p className="lead">Switch the style in settings and every file opens in it.</p></Reveal>
      </div>
      <Reveal className="container" delay={0.1}><ToolbarShowcase /></Reveal>
    </section>
  )
}
