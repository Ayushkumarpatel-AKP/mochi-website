import { useRef, useState } from 'react'
import { Reveal } from '../components/Reveal'

export function DemoSection() {
  const [playing, setPlaying] = useState(false)
  const video = useRef<HTMLVideoElement>(null)
  const start = () => {
    setPlaying(true)
    requestAnimationFrame(() => video.current?.play().catch(() => {}))
  }
  return (
    <section className="band band--paper" id="demo">
      <div className="container">
        <Reveal>
          <div className="demo-head">
            <h2>See Mochi at work.</h2>
            <p className="lead">A friendly tour, under two minutes: drag a file, pick a slice, and it is done.</p>
          </div>
          <div className="demo-frame">
            {playing ? (
              <video ref={video} className="demo-video" src="/demo/mochi-demo.mp4" poster="/demo/mochi-demo-poster.jpg" controls playsInline preload="auto" />
            ) : (
              <button type="button" className="demo-play" onClick={start} aria-label="Play the Mochi demo video">
                <img src="/demo/mochi-demo-poster.jpg" alt="" width="1600" height="900" loading="lazy" />
                <span className="demo-btn" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="34" height="34"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
                </span>
                <span className="demo-cap">Play the demo</span>
              </button>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
