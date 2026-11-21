# Mochi website

The download page for [Mochi](https://mochi.enigmadev.tech), a cute Windows file converter with a donut toolbar.

**Stack:** React 18, TypeScript, Vite, Tailwind CSS v4, Motion (Framer Motion), GSAP ScrollTrigger, Lenis, React Three Fiber, and Stageshow for the animated product demos (`src/kit`).

```
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check and build to dist/
```

- `src/sections/` one component per page section
- `src/components/` shared pieces (Button, Reveal, Parallax, Magnetic, ...)
- `src/demos/` the animated Mochi UI demos
- `src/lib/config.ts` the version and the installer download link
- `public/stickers`, `public/brand`, `public/photos` the mascot, logo and credited photographs

The download button points at `https://github.com/Ayushkumarpatel-AKP/mochi/releases/latest/download/Mochi-Setup.exe`: every Mochi release uploads the installer under that fixed name, so the link never needs editing. Bump `VERSION` in `src/lib/config.ts` when a new version ships.

Licences: site code MIT. `src/kit` is Stageshow (MIT, see `STAGESHOW-LICENSE`). Photographs are from Wikimedia Commons and credited in the footer.
