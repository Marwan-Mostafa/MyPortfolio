import Header from './components/layout/Header.jsx'
import Button from './components/ui/Button.jsx'
import { profile } from './data/profile.js'
import Hero from './sections/Hero.jsx'
import Upcoming from './sections/Upcoming.jsx'
import Work from './sections/Work.jsx'

export default function App() {
  return (
    <div id="top">
      <a href="#main" className="sr-only rounded-control bg-white px-4 py-3 font-semibold focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-20">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Work />
        <Upcoming id="about" title="About me">
          This section is being built.
        </Upcoming>
        <Upcoming id="certificates" title="Certificates">
          This section is being built.
        </Upcoming>
        <Upcoming id="contact" title="Contact">
          <Button variant="text" href={`mailto:${profile.email}`} className="px-0!">
            {profile.email}
          </Button>
        </Upcoming>
      </main>
    </div>
  )
}
