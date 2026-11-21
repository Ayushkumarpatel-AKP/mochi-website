import { motion, useReducedMotion } from 'motion/react'
import { AiDemo } from '../demos/AiDemo'
import { BounceMochi } from '../Mascot'
import { Reveal } from '../components/Reveal'
import { AI_TOOLS } from '../data/content'

export function AiSection() {
  const reduce = useReducedMotion()
  return (
    <section className="band band--matcha" id="ai">
      <div className="container split split--flip">
        <Reveal className="demo-wrap">
          <BounceMochi className="peek peek--ai" />
          <AiDemo />
        </Reveal>
        <Reveal className="split-copy" delay={0.1}>
          <h2>Ask a file a question.</h2>
          <p className="lead">Connect Grok, OpenAI, Gemini or Ollama. Keys stay in Windows DPAPI, and nothing is sent until you run a tool.</p>
          <ul className="rows">
            {AI_TOOLS.map(({ title, line, icon: Icon }, n) => (
              <motion.li
                key={title}
                initial={reduce ? false : { opacity: 0, x: 28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '0px 0px -8% 0px' }}
                transition={{ duration: 0.5, delay: 0.15 + n * 0.09, ease: [0.16, 1, 0.3, 1] }}
                whileHover={reduce ? undefined : { x: 6 }}
              >
                <span className="rows-ico" data-i={n}><Icon size={20} /></span>
                <b>{title}</b>
                <span>{line}</span>
              </motion.li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
