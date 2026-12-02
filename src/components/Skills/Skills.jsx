import { Code2, CreditCard, Database, Layers3, Wrench } from 'lucide-react'
import { skillGroups } from '../../data/portfolio.js'
import './Skills.css'

const icons = {
  frontend: Layers3,
  backend: Code2,
  database: Database,
  payments: CreditCard,
  tools: Wrench,
}

export default function Skills() {
  return (
    <section className="skills-section section-shell section-space" id="skills">
      <div className="section-heading">
        <div><p className="eyebrow">TECHNICAL SKILLS</p><h2>My toolkit<span className="heading-period">.</span></h2></div>
        <p className="section-intro">The tools I use to shape interfaces, build application logic and bring products into production.</p>
      </div>
      <div className="skills-grid">
        {skillGroups.map((group, index) => {
          const Icon = icons[group.icon]
          return (
            <article className="skill-card" key={group.title} style={{ '--card-order': index }}>
              <div className="skill-card-top"><span className="skill-icon"><Icon size={20} /></span><span className="skill-index">0{index + 1}</span></div>
              <h3>{group.title}</h3>
              <ul>
                {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </article>
          )
        })}
      </div>
    </section>
  )
}
