import { Header } from './components/Header/Header'
import { Hero } from './components/Hero/Hero'
import { Manifesto } from './components/Manifesto/Manifesto'
import { Projects } from './components/Projects/Projects'
import { FleetShowcase } from './components/FleetShowcase/FleetShowcase'
import { FeatureGrid } from './components/FeatureGrid/FeatureGrid'
import { CityStrip } from './components/CityStrip/CityStrip'
import { SiteFooter } from './components/SiteFooter/SiteFooter'
import { useLenisGsap } from './hooks/useLenisGsap'
import { useScrollAnimations } from './hooks/useScrollAnimations'

import './App.scss'

function App() {
  useLenisGsap()
  const scrollRootRef = useScrollAnimations()

  return (
    <div className="app" ref={scrollRootRef}>
      <Header />
      <main>
        <Hero />
        <Manifesto />
        <Projects />
        <FleetShowcase />
        <FeatureGrid />
        <CityStrip />
        <SiteFooter />
      </main>
    </div>
  )
}

export default App
