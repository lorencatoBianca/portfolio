import { useRef } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero/Hero'
import Stack from './components/Stacks/Stack'
import Colleges from './components/Colleges/Colleges'
import Projects from './components/Projects/Projects'
import Books from './components/Books/Books'
import Footer from './components/Footer/Footer'

function App() {
  const nextSection = useRef(null)

  return (
    <div className="app-container">
      <Navbar />
      <Hero onScroll={() => nextSection.current.scrollIntoView({ behavior: 'smooth' })} />
      <Stack ref={nextSection} />
      <Colleges />
      <Projects />
      <Books />
      <Footer />
    </div>
  )
}

export default App
