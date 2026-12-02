import { ArrowDown, ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../../data/portfolio.js'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero section-shell" id="home">
      <div className="hero-copy">
        <p className="eyebrow"><span className="availability-dot" /> OPEN TO NEW OPPORTUNITIES</p>
        <h1>Hi, I’m<br />Bhabesh <span className="gradient-text">Mohapatra</span></h1>
        <p className="hero-role">Full Stack Developer <span>|</span> MERN Stack Developer</p>
        <p className="hero-description">
          Building scalable web applications and modern digital experiences with 3+ years of development experience.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">View Projects <ArrowRight size={17} /></a>
          <a className="button button-outline" href={profile.resume} download>Download Resume <Download size={16} /></a>
          <a className="button button-quiet" href="#contact">Contact Me <ArrowDown size={16} /></a>
        </div>
        <div className="hero-meta">
          <span><b>3+</b> years experience</span>
          <i />
          <span>{profile.location}</span>
        </div>
        <div className="social-links" aria-label="Social links">
          <a href={`mailto:${profile.email}`} aria-label="Email Bhabesh"><Mail size={17} /><span>Email</span></a>
          {profile.githubUrl
            ? <a href={profile.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={17} /><span>GitHub</span></a>
            : <span className="social-unavailable" aria-label="GitHub profile link not provided"><Github size={17} /><span>GitHub</span></span>}
          {profile.linkedinUrl
            ? <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><Linkedin size={17} /><span>LinkedIn</span></a>
            : <span className="social-unavailable" aria-label="LinkedIn profile link not provided"><Linkedin size={17} /><span>LinkedIn</span></span>}
        </div>
      </div>

      <div className="hero-visual" aria-label="Bhabesh Mohapatra monogram artwork">
        <div className="visual-topline"><span>ENGINEER · BUILDER · COLLABORATOR</span><span>20°17′N 85°49′E</span></div>
        <div className="visual-grid" />
        <div className="portrait-frame">
          <span className="frame-corner frame-corner-a" />
          <span className="frame-corner frame-corner-b" />
          <div className="portrait-glow" />
          <div className="monogram">BM</div>
          <span className="portrait-caption">BHABESH<br />MOHAPATRA</span>
        </div>
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <div className="visual-chip chip-stack"><span className="chip-dot" /> MERN STACK</div>
        <div className="visual-chip chip-years"><strong>03<span>+</span></strong><small>YEARS<br />BUILDING</small></div>
        <span className="visual-coordinate">BHUBANESWAR / INDIA</span>
        <span className="visual-index">01 — 09</span>
      </div>
      <a className="scroll-cue" href="#about"><span /> SCROLL TO EXPLORE</a>
    </section>
  )
}
