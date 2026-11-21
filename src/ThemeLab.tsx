import { useState } from 'react'
import { Check, FileText, Film, Image as Img } from 'lucide-react'

const THEMES = ['mochi', 'midnight', 'graphite', 'dracula', 'nord', 'forest', 'sunset', 'solar', 'sakura', 'paper', 'ocean', 'mono']
const NAMES: Record<string, string> = { mochi: 'Mochi', midnight: 'Midnight', graphite: 'Graphite', dracula: 'Dracula', nord: 'Nord', forest: 'Forest', sunset: 'Sunset', solar: 'Solar', sakura: 'Sakura', paper: 'Paper', ocean: 'Ocean', mono: 'Mono' }

export function ThemeLab() {
  const [t, setT] = useState('mochi')
  const surprise = () => setT(THEMES[Math.floor(Math.random() * THEMES.length)])
  return (
    <div className="tl-wrap">
      <div className="tl" data-theme={t}>
        <aside className="tl-side">
          <b>Mochi</b>
          <span data-on>Convert</span>
          <span>Presets</span>
          <span>AI</span>
          <span>Engines</span>
        </aside>
        <div className="tl-main">
          <div className="tl-card">
            <div className="tl-row"><Film size={16} /> goa-trip.mov <em>Done</em></div>
            <div className="tl-row"><FileText size={16} /> invoice-march.pdf <em>Done</em></div>
            <div className="tl-row"><Img size={16} /> logo-final.png <em className="tl-run">Working</em></div>
          </div>
          <div className="tl-bar"><span /></div>
          <div className="tl-actions">
            <span className="tl-btn"><Check size={14} strokeWidth={3} /> Open folder</span>
            <span className="tl-ghost">Undo</span>
          </div>
        </div>
      </div>
      <div className="tl-picks" role="group" aria-label="Theme">
        {THEMES.map((id) => (
          <button key={id} className="tl-pick" data-theme={id} aria-pressed={id === t} onClick={() => setT(id)}>
            <span className="tl-dot" />
            {NAMES[id]}
          </button>
        ))}
        <button className="tl-pick tl-surprise" onClick={surprise}>Surprise me</button>
      </div>
    </div>
  )
}
