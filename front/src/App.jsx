import Navbar from './components/navbar'
import BodySection from './components/bodySection'
import Projects from './components/projects'
import Skills from './components/skills'
import Experience from './components/experience'
import Contact from './components/contact'
import GoBackTop from './components/goBackTop'
import NotFound from './components/notFound'

const HOME_PATHS = ['/', '/index.html'];

function App() {
  // Single-page site: any other path is an unknown route.
  if (!HOME_PATHS.includes(window.location.pathname)) return <NotFound />

  return (
    <div className="min-h-screen bg-ink text-fg">
      <Navbar />
      <div className="mx-auto max-w-6xl border-x border-line">
        <main>
          <BodySection />
          <Projects />
          <Skills />
          <Experience />
        </main>
        <Contact />
      </div>
      <GoBackTop />
    </div>
  )
}

export default App
