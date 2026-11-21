import { brandUrl } from '../Mascot'

export function Footer() {
  return (
    <footer className="border-t-2 border-mochi-bean-2 bg-mochi-bean py-10 text-mochi-snow">
      <div className="mx-auto flex w-full max-w-[1360px] flex-wrap items-center justify-between gap-10 px-4 sm:px-6 lg:px-16">
        <span className="inline-flex items-center gap-2 font-head text-2xl font-bold leading-none tracking-tight">
          <img className="size-10" src={brandUrl('mochi-64.png')} alt="" width={40} height={40} />
          <span>Mochi</span>
        </span>
        <p className="max-w-[60ch] text-sm opacity-80">Made by Ayush Kumar Patel, MIT licence. Built from Filee 2.3.0 (MIT): its interface strings and What's New slides belong to the Filee authors.</p>
        <p className="w-full max-w-[90ch] text-xs opacity-60">
          Photographs from Wikimedia Commons: <a href="https://commons.wikimedia.org/wiki/File:Sunset_Agta_Beach_Resort_-_Biliran_Philippines.jpg">Leodb</a> (CC BY-SA 3.0), <a href="https://commons.wikimedia.org/wiki/File:Bangladeshi_Prawn_Curry.jpg">Jubair1985</a> (CC BY-SA 4.0), <a href="https://commons.wikimedia.org/wiki/File:Ensenada_fish_market_2.jpg">Tomascastelazo</a> (CC BY-SA 3.0), <a href="https://commons.wikimedia.org/wiki/File:Night_Train.jpg">Tiraspolsky</a> (CC0). Cropped and resized.
        </p>
      </div>
    </footer>
  )
}
