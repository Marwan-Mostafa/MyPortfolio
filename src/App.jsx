import Footer from './components/layout/Footer.jsx'
import Header from './components/layout/Header.jsx'
import About from './sections/About.jsx'
import Certificates from './sections/Certificates.jsx'
import Contact from './sections/Contact.jsx'
import Hero from './sections/Hero.jsx'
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
        <About />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
