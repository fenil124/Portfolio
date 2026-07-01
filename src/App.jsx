import { Suspense, lazy } from 'react'
import { HelmetProvider, Helmet } from 'react-helmet-async'
import MainLayout from './layouts/MainLayout'
import Navbar from './components/sections/Navbar'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Projects from './components/sections/Projects'
import Experience from './components/sections/Experience'
import Contact from './components/sections/Contact'
import Footer from './components/sections/Footer' 
import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/react"

// Lazy-load heavier sections for code splitting
// const Experience = lazy(() => import('./components/sections/Experience'))
// const Contact = lazy(() => import('./components/sections/Contact'))

function PageLoader() {
  return (
    <div className="flex h-20 items-center justify-center">
      <div className="h-6 w-6 animate-spin rounded-full border-2 border-accent border-t-transparent" />
    </div>
  )
}

export default function App() {
  return (
    <HelmetProvider>
      <Helmet>
        <title>Fenil Suhagiya | Frontend Developer & React Developer</title>
        <meta name="description" content="Fenil Suhagiya — Frontend Developer & React Developer portfolio. Building modern web experiences with React, Tailwind CSS, and Vite." />
      </Helmet>

      <MainLayout>
        <div className="min-h-screen bg-bg text-white">
          <Navbar />

          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Suspense fallback={<PageLoader />}>
              <Experience />
            </Suspense>
            <Suspense fallback={<PageLoader />}>
              <Contact />
            </Suspense>
          </main>

          <Footer />
        </div>
      </MainLayout>
      <Analytics/>
      <SpeedInsights/> 
    </HelmetProvider>
  )
}
