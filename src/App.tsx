import { About } from './components/About'
import { Backdrop } from './components/Backdrop'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Hero } from './components/Hero'
import { Marquee } from './components/Marquee'
import { Nav } from './components/Nav'
import { Stack } from './components/Stack'
import { Work } from './components/Work'
import { BookingStory } from './immersive/BookingStory'
import { IntroScene } from './immersive/IntroScene'
import { ExperienceScene, StackScene } from './immersive/LaterScenes'
import { useImmersive } from './immersive/stage'
import { useWarpLinks } from './immersive/warp'
import { WorkChapters } from './immersive/WorkChapters'

export function App() {
  // Full-screen scroll scenes on roomy screens; the classic layout on phones
  // and for anyone who prefers reduced motion.
  const immersive = useImmersive()
  useWarpLinks()
  return (
    <>
      <a className="skip" href="#about">Skip to content</a>
      <Backdrop />
      <Nav />
      {immersive ? (
        <main className="is-immersive">
          <IntroScene />
          <BookingStory />
          <Marquee />
          <About />
          <WorkChapters />
          <ExperienceScene />
          <StackScene />
        </main>
      ) : (
        <main>
          <Hero />
          <Marquee />
          <About />
          <Work />
          <Experience />
          <Stack />
        </main>
      )}
      <Contact />
      <div id="warp" className="warp" aria-hidden>
        <span className="warp-line" />
        <span className="warp-label" />
      </div>
    </>
  )
}
