import { GraduationCap } from 'lucide-react'
import './Education.css'

export default function Education() {
  return (
    <section className="education-section section-shell section-space" id="education">
      <div className="education-card">
        <span className="education-icon"><GraduationCap size={22} /></span>
        <div className="education-copy">
          <p className="eyebrow">EDUCATION</p>
          <h2>Bachelor of Technology <span>(B.Tech)</span></h2>
          <p>Computer Science <i>·</i> Satyasai Engineering College, Odisha</p>
        </div>
        <span className="education-date">APR 2017 — JUN 2021</span>
      </div>
    </section>
  )
}
