import { Sticker } from '../Mascot'
import { ThemeLab } from '../ThemeLab'
import { Reveal } from '../components/Reveal'

export function ThemesSection() {
  return (
    <section className="band band--ramune" id="themes">
      <div className="container split split--flip">
        <Reveal className="demo-wrap">
          <Sticker id="m07" className="peek peek--theme" />
          <ThemeLab />
        </Reveal>
        <Reveal className="split-copy" delay={0.1}>
          <h2>Make it yours in one click.</h2>
          <p className="lead">System, light, dark or auto by time. Mica or Acrylic glass. Copy a whole look as one code and paste it on another PC.</p>
        </Reveal>
      </div>
    </section>
  )
}
