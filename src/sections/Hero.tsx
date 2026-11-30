import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform, type Variants } from 'motion/react'
import { Download, Play } from 'lucide-react'
import { HeroDemo } from '../demos/HeroDemo'
import { Pet } from '../Mascot'
import { Button } from '../components/Button'
import { Magnetic } from '../components/Magnetic'
import { Parallax } from '../components/Parallax'
import { HEADLINE } from '../data/content'
import { DOWNLOAD_URL, VERSION } from '../lib/config'

const word: Variants = {
  hidden: { opacity: 0, y: 26, scale: 0.94 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 220, damping: 18 } },
}
const rise: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
}

const KINDS = ['video', 'photo', 'PDF', 'spreadsheet', 'e-book']

function RotatingKind() {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  useEffect(() => {
    if (reduce) return
    const t = window.setInterval(() => setI((n) => (n + 1) % KINDS.length), 2100)
    return () => clearInterval(t)
  }, [reduce])
  return (
    <span className="kind" aria-live="off">
      <span className="kind-sizer" aria-hidden="true">spreadsheet</span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.b
          key={KINDS[i]}
          className="kind-word"
          initial={reduce ? false : { y: '70%', opacity: 0, rotateX: -50 }}
          animate={{ y: 0, opacity: 1, rotateX: 0 }}
          exit={{ y: '-70%', opacity: 0, rotateX: 50 }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
        >
          {KINDS[i]}
        </motion.b>
      </AnimatePresence>
    </span>
  )
}

export function Hero() {
  const reduce = useReducedMotion()
  // the demo leans toward the pointer
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const sx = useSpring(px, { stiffness: 120, damping: 16 })
  const sy = useSpring(py, { stiffness: 120, damping: 16 })
  const rotY = useTransform(sx, [-1, 1], [-7, 7])
  const rotX = useTransform(sy, [-1, 1], [5, -5])

  return (
    <section className="hero" id="top">
      <div className="container hero-in">
        <motion.div className="hero-copy" initial={reduce ? false : 'hidden'} animate="show" transition={{ staggerChildren: 0.08, delayChildren: 0.1 }}>
          <h1>
            {HEADLINE.map((w) => (
              <motion.span key={w} variants={word} className={`hw${w === 'donut' ? ' hw--hot' : ''}`}>{w}</motion.span>
            ))}
          </h1>
          <motion.p variants={rise} className="lead">Drop a <RotatingKind /> and Mochi opens a ring of tools around it.</motion.p>
          <motion.div variants={rise} className="actions">
            <Magnetic><Button size="lg" href={DOWNLOAD_URL}><Download size={20} /> Download for Windows</Button></Magnetic>
            <Button variant="line" size="lg" href="#donut"><Play size={18} /> Try the donut</Button>
          </motion.div>
          <motion.p variants={rise} className="fine">Version {VERSION}, 79 MB, Windows 10 and 11. Free, and your files stay on your PC.</motion.p>
        </motion.div>
        <div
          className="hero-stage"
          onPointerMove={(e) => {
            if (reduce) return
            const r = e.currentTarget.getBoundingClientRect()
            px.set(((e.clientX - r.left) / r.width) * 2 - 1)
            py.set(((e.clientY - r.top) / r.height) * 2 - 1)
          }}
          onPointerLeave={() => { px.set(0); py.set(0) }}
        >
          <Parallax distance={26} className="hero-ring-wrap"><span className="hero-ring" aria-hidden="true" /></Parallax>
          <motion.div className="hero-tilt" style={reduce ? undefined : { rotateX: rotX, rotateY: rotY }}>
            <HeroDemo />
          </motion.div>
          <Parallax distance={-34} className="hero-pet-wrap"><Pet moods={['m03', 'm04', 'm01', 'm08']} label="Cheer Mochi up" className="hero-pet" /></Parallax>
        </div>
      </div>
    </section>
  )
}
