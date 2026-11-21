import { FeatureMarquee } from './components/FeatureMarquee'
import { Footer } from './components/Footer'
import { Nav } from './components/Nav'
import { ScrollProgress } from './components/ScrollProgress'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { AiSection } from './sections/AiSection'
import { DemoSection } from './sections/DemoSection'
import { DonutSection } from './sections/DonutSection'
import { DownloadSection } from './sections/DownloadSection'
import { FactsSection } from './sections/FactsSection'
import { FormatsSection } from './sections/FormatsSection'
import { Hero } from './sections/Hero'
import { MoodsSection } from './sections/MoodsSection'
import { RenameSection } from './sections/RenameSection'
import { ThemesSection } from './sections/ThemesSection'
import { ToolbarsSection } from './sections/ToolbarsSection'

export function App() {
  useSmoothScroll()
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <ScrollProgress />
      <Nav />
      <main id="main">
        <Hero />
        <FeatureMarquee />
        <DemoSection />
        <DonutSection />
        <AiSection />
        <RenameSection />
        <FormatsSection />
        <ToolbarsSection />
        <ThemesSection />
        <FactsSection />
        <MoodsSection />
        <DownloadSection />
      </main>
      <Footer />
    </>
  )
}
