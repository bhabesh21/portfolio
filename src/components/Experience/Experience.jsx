import { BriefcaseBusiness, MapPin } from 'lucide-react'
import { experiencePoints, profile } from '../../data/portfolio.js'
import './Experience.css'

export default function Experience() {
  return (
    <section className="experience-section section-shell section-space" id="experience">
      <div className="section-heading">
        <div><p className="eyebrow">PROFESSIONAL EXPERIENCE</p><h2>Where I work<span className="heading-period">.</span></h2></div>
        <p className="section-intro">Growing products and solving practical engineering problems with a collaborative team.</p>
      </div>
      <article className="experience-card">
        <div className="experience-side">
          <span className="experience-icon"><BriefcaseBusiness size={19} /></span>
          <span className="experience-date">MAR 2023 — PRESENT</span>
          <span className="experience-current"><i /> CURRENT ROLE</span>
        </div>
        <div className="experience-body">
          <div className="experience-heading">
            <div><h3>Full Stack Developer</h3><p>{profile.company}</p></div>
            <span className="experience-place"><MapPin size={14} /> Bhubaneswar, Odisha</span>
          </div>
          <ul>
            {experiencePoints.map((point) => <li key={point}>{point}</li>)}
          </ul>
          <div className="experience-tech"><span>TECH STACK</span> React.js · Vue.js · Node.js · Express.js · MongoDB · HTML · CSS · Bootstrap · REST APIs · Git · Postman</div>
        </div>
      </article>
    </section>
  )
}
