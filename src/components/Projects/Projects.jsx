import { useState } from 'react'
import { ArrowUpRight, ChevronDown, Code2, Dumbbell, LayoutDashboard, Users, Utensils, Wallet } from 'lucide-react'
import { projects } from '../../data/portfolio.js'
import './Projects.css'

const previewIcons = {
  gymdesk: Dumbbell,
  crm: LayoutDashboard,
  hrm: Users,
  invorail: Wallet,
  food: Utensils,
}

function ProductPreview({ project }) {
  if (project.image) {
    return (
      <div className={`product-preview preview-${project.accent}`}>
        <img className="project-preview-image" src={project.image} alt={`${project.name} dashboard`} />
        <span className="preview-code"><Code2 size={13} /> LIVE PRODUCT</span>
      </div>
    )
  }

  const Icon = previewIcons[project.accent]
  return (
    <div className={`product-preview preview-${project.accent}`} aria-label={`${project.name} visual preview`}>
      <div className="mock-browser">
        <div className="mock-browser-bar"><span className="mock-mark"><Icon size={12} /></span><span className="mock-name">{project.mark}</span><span className="mock-controls"><i /><i /><i /></span></div>
        <div className="mock-app">
          <aside className="mock-sidebar"><b /><i /><i /><i /><i /></aside>
          <div className="mock-main">
            <div className="mock-title"><span /><i /></div>
            <div className="mock-metrics"><i /><i /><i /></div>
            <div className="mock-content">
              <div className="mock-chart"><i /><i /><i /><i /><i /><i /><i /></div>
              <div className="mock-list"><i /><i /><i /></div>
            </div>
          </div>
        </div>
      </div>
      <span className="preview-glow" />
      <span className="preview-code"><Code2 size={13} /> PRODUCT CONCEPT</span>
    </div>
  )
}

function ProjectCard({ project }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <article className={`project-card project-${project.accent}`}>
      <ProductPreview project={project} />
      <div className="project-content">
        <div className="project-meta"><span>{project.number}</span><span>{project.kind}</span></div>
        <h3>{project.name}</h3>
        <p className="project-summary">{project.summary}</p>
        <ul className="project-tags" aria-label={`${project.name} technologies`}>
          {project.stack.map((item) => <li key={item}>{item}</li>)}
        </ul>
        {expanded && (
          <ul className="project-features">
            {project.features.map((feature) => <li key={feature}>{feature}</li>)}
          </ul>
        )}
        <button className="project-details-button" type="button" aria-expanded={expanded} onClick={() => setExpanded((open) => !open)}>
          {expanded ? 'Hide details' : 'View details'} <ChevronDown size={15} className={expanded ? 'is-rotated' : ''} />
        </button>
        {project.url && (
          <a className="project-live-link" href={project.url} target="_blank" rel="noreferrer">
            Visit live project <ArrowUpRight size={15} />
          </a>
        )}
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <section className="projects-section section-shell section-space" id="projects">
      <div className="section-heading">
        <div><p className="eyebrow">SELECTED WORK</p><h2>Built to solve<span className="heading-period">.</span></h2></div>
        <p className="section-intro">A selection of full-stack applications, built across CRM, HR operations, payments and online ordering.</p>
      </div>
      <div className="projects-grid">
        {projects.map((project) => <ProjectCard project={project} key={project.number} />)}
      </div>
      <a className="projects-contact" href="#contact">Interested in a similar build? Let’s talk <ArrowUpRight size={15} /></a>
    </section>
  )
}
