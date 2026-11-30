import { lazy, Suspense } from 'react'
import { Download, Github } from 'lucide-react'
import { Sticker } from '../Mascot'
import { Button } from '../components/Button'
import { Magnetic } from '../components/Magnetic'
import { Reveal } from '../components/Reveal'
import { DOWNLOAD_URL, INSTALLER, REPO_URL } from '../lib/config'

const Mochi3D = lazy(() => import('../components/Mochi3D'))

export function DownloadSection() {
  return (
    <section className="band band--bean" id="download">
      <div className="mx-auto grid w-full max-w-[1360px] items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-16">
        <Reveal className="grid gap-6">
          <h2 className="font-head text-[length:var(--text-section)] font-bold leading-[1.06] tracking-tight">Install Mochi.</h2>
          <p className="max-w-[36ch] text-[length:var(--text-lead)] leading-snug">It installs for you alone, with no administrator prompt. Tick the Explorer option and every file gets Convert with Mochi on right-click.</p>
          <div className="grid justify-items-start gap-4">
            <Magnetic><Button variant="berry" size="xl" href={DOWNLOAD_URL}><Download size={24} /> {INSTALLER}</Button></Magnetic>
            <p className="text-sm opacity-75">79 MB. Windows 10 and 11, 64-bit.</p>
            <a className="inline-flex items-center gap-2 font-semibold underline underline-offset-4 hover:text-mochi-yolk" href={REPO_URL}><Github size={18} /> Releases and help on GitHub</a>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="relative mx-auto aspect-square w-full max-w-[460px] cursor-grab active:cursor-grabbing">
          <Suspense fallback={<Sticker id="m15" className="mx-auto w-1/2" />}>
            <Mochi3D />
          </Suspense>
          <p className="pointer-events-none absolute inset-x-0 bottom-0 text-center text-sm opacity-70">Drag to turn. Click to squish.</p>
        </Reveal>
      </div>
    </section>
  )
}
