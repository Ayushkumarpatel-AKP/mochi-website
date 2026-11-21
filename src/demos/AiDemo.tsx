import { Collapse, Field, Stage, Stream, Text, Window, type Act } from '../kit'
import { Check, Copy, FileText, ImageIcon, MessageCircleQuestion, ScrollText } from 'lucide-react'
import './ai.css'

// "Ask this file": pick the tool, the PDF lands, a question is typed, Mochi
// reads (a pulsing orb and a sweep), the answer streams in, page references
// pop in under it and the copy button ticks. Plays once; the still is the payoff.

const Q = 'When can I move out?'
const A =
  'Either side can end the lease with two months written notice. If you give notice today, your last day is the end of next month, and the deposit comes back within a month of handing over the keys.'
const WORDS = A.split(' ').length

type S = { tab: number; file: boolean; draft: string; sent: boolean; phase: 'idle' | 'thinking' | 'answer'; words: number; refs: boolean; copied: boolean }
const initial: S = { tab: 0, file: false, draft: '', sent: false, phase: 'idle', words: 0, refs: false, copied: false }
const poster: S = { tab: 1, file: true, draft: '', sent: true, phase: 'answer', words: WORDS, refs: true, copied: false }

async function script(a: Act<S>) {
  await a.wait(700)
  await a.move('tab-1')
  await a.wait(250)
  await a.click()
  await a.set({ tab: 1 })
  await a.wait(350)
  await a.set({ file: true })
  await a.wait(600)
  await a.type('draft', Q, { interval: 36 })
  await a.wait(350)
  a.put({ sent: true, draft: '' })
  await a.wait(400)
  a.put({ phase: 'thinking' })
  await a.wait(1400)
  a.put({ phase: 'answer' })
  for (let i = 1; i <= WORDS; i++) {
    a.put({ words: i })
    await a.wait(36)
  }
  await a.wait(250)
  await a.set({ refs: true })
  await a.wait(700)
  await a.move('copy')
  await a.wait(250)
  await a.click()
  await a.set({ copied: true })
  await a.wait(2400)
}

const TABS = [
  { label: 'Summarise', icon: <ScrollText size={14} /> },
  { label: 'Ask this file', icon: <MessageCircleQuestion size={14} /> },
  { label: 'Explain image', icon: <ImageIcon size={14} /> },
]

export function AiDemo() {
  return (
    <Stage
      width={600}
      height={420}
      compact={{ below: 520, width: 358, height: 500 }}
      initial={initial}
      poster={poster}
      script={script}
      play="once"
      cursor={{ at: { wide: { x: 520, y: 380 }, compact: { x: 300, y: 450 } } }}
      className="ai"
    >
      {(s) => (
        <Window title="Mochi AI" className="ai-win">
          <div className="ai-body">
            <div className="ai-tabs" role="presentation">
              {TABS.map((t, i) => (
                <span key={t.label} className="ai-tab" data-on={s.tab === i} data-target={`tab-${i}`} data-cursor="pointer">
                  {t.icon}
                  {t.label}
                </span>
              ))}
            </div>
            <Collapse open={s.file}>
              <div className="ai-file">
                <FileText size={16} />
                <Text>flat-lease.pdf</Text>
                <span className="ai-pages">12 pages</span>
              </div>
            </Collapse>
            <div className="ai-thread">
              <Collapse open={s.sent} reveal="drop" from="below">
                <div className="ai-q">
                  <Text>{Q}</Text>
                </div>
              </Collapse>
              <Collapse open={s.phase === 'thinking'}>
                <div className="ai-think">
                  <span className="ai-orb" />
                  <Text>Reading flat-lease.pdf</Text>
                  <span className="ai-sweep" />
                </div>
              </Collapse>
              <Collapse open={s.phase === 'answer'}>
                <div className="ai-a">
                  <Stream className="ai-stream" text={A} count={s.words} />
                  <div className="ai-refs" data-on={s.refs || undefined}>
                    <span className="ai-ref">Page 4</span>
                    <span className="ai-ref">Clause 7</span>
                    <span className="ai-copy" data-target="copy" data-cursor="pointer" data-done={s.copied || undefined}>
                      {s.copied ? <Check size={14} strokeWidth={3} /> : <Copy size={14} />}
                      {s.copied ? 'Copied' : 'Copy'}
                    </span>
                  </div>
                </div>
              </Collapse>
            </div>
            <Field className="ai-composer" value={s.draft} placeholder="Ask anything about this file" focused={s.file && !s.sent} />
          </div>
        </Window>
      )}
    </Stage>
  )
}
