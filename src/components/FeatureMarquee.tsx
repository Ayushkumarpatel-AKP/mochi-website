import { useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { stickerUrl } from '../Mascot'
import './featuremarquee.css'


// Every feature, with its Mochi, in one slow strip under the hero. It stops when
// the pointer or keyboard focus is on it, and has a Pause button.

const FEATURES: { id: string; title: string; line: string; href: string }[] = [
  { id: 'm10', title: 'Convert anything', line: '38 engines under one donut', href: '#formats' },
  { id: 'm09', title: 'Ask a file', line: 'Summarise, explain, answer', href: '#ai' },
  { id: 'm02', title: 'Smart rename', line: 'Clear names with an undo', href: '#rename' },
  { id: 'm08', title: 'Five toolbars', line: 'Panel, dock, bar, tiles, donut', href: '#toolbars' },
  { id: 'm07', title: '12 looks', line: 'Plus a hue slider', href: '#themes' },
  { id: 'm11', title: 'Watch folders', line: 'Convert on arrival', href: '#donut' },
  { id: 'm14', title: 'Translate files', line: 'Locally, with Ollama', href: '#ai' },
  { id: 't14', title: 'Tidy a messy folder', line: 'A plan first, undo after', href: '#donut' },
  { id: 'm06', title: 'Search by meaning', line: 'Find it by what it says', href: '#ai' },
  { id: 't10', title: 'Annotate and blur', line: 'Pictures and PDF pages', href: '#donut' },
  { id: 'm15', title: 'Right-click it', line: 'Convert with Mochi in Explorer', href: '#download' },
  { id: 'm16', title: 'Lives in the tray', line: 'Quiet until you need it', href: '#download' },
]

export function FeatureMarquee() {
  const [paused, setPaused] = useState(false)
  return (
    <section className="fm" aria-label="Features at a glance">
      <div className="fm-view" data-paused={paused}>
        <ul className="fm-track">
          {[...FEATURES, ...FEATURES].map((f, i) => (
            <li key={i} aria-hidden={i >= FEATURES.length || undefined}>
              <a className="fm-card" href={f.href} tabIndex={i >= FEATURES.length ? -1 : undefined}>
                <img src={stickerUrl(f.id)} alt="" width={52} height={46} loading="lazy" decoding="async" draggable={false} />
                <b>{f.title}</b>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <button type="button" className="fm-pause" onClick={() => setPaused((p) => !p)} aria-pressed={paused} aria-label={paused ? 'Play the feature strip' : 'Pause the feature strip'}>
        {paused ? <Play size={16} /> : <Pause size={16} />}
      </button>
    </section>
  )
}
