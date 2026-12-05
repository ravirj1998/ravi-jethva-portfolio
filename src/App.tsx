import { useEffect } from 'react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { About, Contact, Experience, Footer, Gallery, Showreel, Skills } from './components/Sections'

export default function App() {
  // Content renders after load, so jump to a #section link once it exists.
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1))
    if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
  }, [])
  return (
    <>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to work
      </a>
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Showreel />
        <Gallery />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
