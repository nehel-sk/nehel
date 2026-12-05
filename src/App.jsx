
import './App.css'
import About from './components/about'
import Contact from './components/contact'
import Footer from './components/footer'
import Hero from './components/hero'
import Navbar from './components/navabar'
import Projects from './components/projects'
import Services from './components/services'
import Skills from './components/skills'

function App() {

  return (
    <>
      <div>
        <Navbar />
        <Hero />
        <About />
        {/* <Services /> */}
        <Skills />
        <Projects />
        <Contact />
        <Footer />
      </div>
    </>
  )
}

export default App
