import { brandUrl } from '../Mascot'
import { NAV } from '../data/content'
import { Button } from './Button'
import { Magnetic } from './Magnetic'

export function Nav() {
  return (
    <header className="sticky top-0 z-[300] bg-mochi-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] w-full max-w-[1360px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-16">
        <a className="inline-flex items-center gap-2 font-head text-2xl font-bold leading-none tracking-tight text-mochi-ink no-underline" href="#top" aria-label="Mochi, top of page">
          <img className="size-10 transition-transform duration-300 ease-out hover:-rotate-6 hover:scale-110" src={brandUrl('mochi-64.png')} alt="" width={40} height={40} />
          <span>Mochi</span>
        </a>
        <nav className="mx-auto hidden gap-6 font-medium lg:flex" aria-label="Sections">
          {NAV.map(([href, label]) => (
            <a key={href} href={href} className="rounded-lg px-1 py-2 no-underline transition-colors hover:bg-mochi-yolk">{label}</a>
          ))}
        </nav>
        <Magnetic><Button href="#download">Download</Button></Magnetic>
      </div>
    </header>
  )
}
