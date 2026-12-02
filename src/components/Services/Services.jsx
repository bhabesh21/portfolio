import { CreditCard, Database, Layers3, MonitorSmartphone, Server, Workflow } from 'lucide-react'
import { services } from '../../data/portfolio.js'
import './Services.css'

const icons = {
  layers: Layers3,
  react: Workflow,
  server: Server,
  database: Database,
  monitor: MonitorSmartphone,
  'credit-card': CreditCard,
}

export default function Services() {
  return (
    <section className="services-section section-shell section-space" id="services">
      <div className="section-heading">
        <div><p className="eyebrow">WHAT I DO</p><h2>From idea to launch<span className="heading-period">.</span></h2></div>
        <p className="section-intro">Flexible engineering support across the product lifecycle, from interface details to production-ready features.</p>
      </div>
      <div className="services-grid">
        {services.map((service, index) => {
          const Icon = icons[service.icon]
          return (
            <article className="service-card" key={service.title}>
              <span className="service-icon"><Icon size={20} /></span>
              <span className="service-index">0{index + 1}</span>
              <h3>{service.title}</h3>
              <p>{service.detail}</p>
            </article>
          )
        })}
      </div>
    </section>
  )
}
