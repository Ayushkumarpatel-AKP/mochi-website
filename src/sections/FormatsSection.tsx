import { motion, useReducedMotion } from 'motion/react'
import { Sparkle, Sticker } from '../Mascot'
import { Parallax } from '../components/Parallax'
import { Reveal } from '../components/Reveal'
import { FORMATS } from '../data/content'

export function FormatsSection() {
  const reduce = useReducedMotion()
  return (
    <section className="band band--paper" id="formats">
      <div className="container formats-grid">
        <div>
          <Reveal><h2 className="wide-head">38 engines, so the format you have turns into the one you need.</h2></Reveal>
          <ul className="formats" aria-label="Some of the formats Mochi handles">
            {FORMATS.map((f, i) => (
              <motion.li
                key={f}
                initial={reduce ? false : { opacity: 0, y: 14, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '0px 0px -5% 0px' }}
                transition={{ type: 'spring', stiffness: 260, damping: 20, delay: (i % 8) * 0.04 }}
                whileHover={reduce ? undefined : { y: -4, rotate: -1.5 }}
              >
                {f}
              </motion.li>
            ))}
          </ul>
          <Reveal><p className="fine">Conversions run on your PC with FFmpeg, ImageMagick, LibreOffice, Pandoc, Ghostscript, Tesseract and engines built into Mochi.</p></Reveal>
        </div>
        <Parallax distance={44} className="formats-art">
          <Sticker id="t04" className="art" />
          <Sparkle className="spark--art spark--art-a" />
          <Sparkle className="spark--art spark--art-b" />
        </Parallax>
      </div>
    </section>
  )
}
