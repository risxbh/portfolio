import { About } from './components/About'
import { Backdrop } from './components/Backdrop'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Hero } from './components/Hero'
import { Marquee } from './components/Marquee'
import { Nav } from './components/Nav'
import { Stack } from './components/Stack'
import { Work } from './components/Work'

export function App() {
  return (
    <>
      <a className="skip" href="#about">Skip to content</a>
      <Backdrop />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Work />
        <Experience />
        <Stack />
      </main>
      <Contact />
    </>
  )
}
