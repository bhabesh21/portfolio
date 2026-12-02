import { ArrowUpRight, Code2, Database, Layers3, Workflow } from 'lucide-react'
import { profile } from '../../data/portfolio.js'
import './About.css'

const strengths = [
  { label: 'Frontend experiences', icon: Layers3 },
  { label: 'APIs & backend systems', icon: Code2 },
  { label: 'Data & payments', icon: Database },
  { label: 'Deployments & delivery', icon: Workflow },
]

export default function About() {
  return (
    <section className="about-section section-shell section-space" id="about">
      <div className="about-heading">
        <p className="eyebrow">ABOUT ME</p>
        <h2>Product-minded.<br /><span className="gradient-text">Full stack by nature.</span></h2>
      </div>
      <div className="about-content">
        <p className="about-lead">
          I’m a Full Stack Developer who enjoys turning complex requirements into clear, dependable digital experiences.
        </p>
        <p>
          With {profile.experience} building web applications, I work across React.js and Vue.js interfaces, Node.js and Express.js backends, and MongoDB and MySQL data. My experience includes REST API development and integration, Stripe payments, responsive UI development, and taking websites through deployment and hosting.
        </p>
        <p>
          At Rixosys Pvt. Ltd., I collaborate with teams to build and maintain client applications—from database schemas and business logic to the details people interact with every day.
        </p>
        <a className="about-contact-link" href="#contact">Let’s build something useful <ArrowUpRight size={16} /></a>
      </div>
      <div className="about-bottom">
        <div className="about-stat"><strong>3<span>+</span></strong><span>YEARS EXPERIENCE</span></div>
        <div className="strength-list">
          {strengths.map(({ label, icon: Icon }) => (
            <span className="strength-item" key={label}><Icon size={16} />{label}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
