import { useEffect } from 'react'
import Footer from './components/layout/Footer.jsx'
import { useLanguage } from './i18n/language.js'
import Header from './components/layout/Header.jsx'
import About from './sections/About.jsx'
import Certificates from './sections/Certificates.jsx'
import Contact from './sections/Contact.jsx'
import Hero from './sections/Hero.jsx'
import Work from './sections/Work.jsx'

export default function App() {
  const { t } = useLanguage()

  // The sections do not exist yet when the browser first reads an address such as /#contact,
  // so jump to the section once the page has rendered.
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1))
    target?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <div id="top">
      <a href="#main" className="sr-only rounded-control bg-surface px-4 py-3 font-semibold focus:not-sr-only focus:absolute focus:top-3 focus:start-3 focus:z-20">
        {t.skip}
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
