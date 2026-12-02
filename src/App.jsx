import Navbar from './components/Navbar/Navbar.jsx'
import Hero from './components/Hero/Hero.jsx'
import About from './components/About/About.jsx'
import Skills from './components/Skills/Skills.jsx'
import Experience from './components/Experience/Experience.jsx'
import Projects from './components/Projects/Projects.jsx'
import Services from './components/Services/Services.jsx'
import Education from './components/Education/Education.jsx'
import Contact from './components/Contact/Contact.jsx'
import Footer from './components/Footer/Footer.jsx'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <div className="ticker" aria-label="Areas of expertise">
          <div className="ticker-track">
            <span>FULL STACK ENGINEERING</span><i>✳</i>
            <span>REACT &amp; NODE.JS</span><i>✳</i>
            <span>PAYMENTS &amp; AUTOMATION</span><i>✳</i>
            <span>BUILT FOR PEOPLE</span><i>✳</i>
            <span>FULL STACK ENGINEERING</span><i>✳</i>
            <span>REACT &amp; NODE.JS</span><i>✳</i>
            <span>PAYMENTS &amp; AUTOMATION</span><i>✳</i>
            <span>BUILT FOR PEOPLE</span><i>✳</i>
          </div>
        </div>
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Services />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
