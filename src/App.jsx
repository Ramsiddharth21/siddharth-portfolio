import { Suspense, lazy } from 'react'
import { useLenis } from './hooks/useLenis'

import Navbar from './components/Navbar'
import CustomCursor from './components/CustomCursor'
import BackgroundMesh from './components/BackgroundMesh'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Footer from './components/Footer'

const Projects = lazy(() => import('./components/Projects'))
const Research = lazy(() => import('./components/Research'))
const Skills = lazy(() => import('./components/Skills'))
const About = lazy(() => import('./components/About'))
const Timeline = lazy(() => import('./components/Timeline'))
const Contact = lazy(() => import('./components/Contact'))

function SectionFallback() {
  return null
}

export default function App() {
  useLenis()

  return (
    <>
      <Navbar />

      <CustomCursor />

      <BackgroundMesh />

      <main>
        <Hero />

        <Stats />

        <Suspense fallback={<SectionFallback />}>
          <Projects />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Research />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Skills />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <About />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Timeline />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Contact />
        </Suspense>
      </main>

      <Footer />
    </>
  )
}