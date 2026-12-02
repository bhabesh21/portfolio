import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { profile } from '../../data/portfolio.js'
import './Contact.css'

export default function Contact() {
  return (
    <section className="contact-section section-shell section-space" id="contact">
      <div className="contact-intro">
        <p className="eyebrow">CONTACT</p>
        <h2>Have a good one<br />in mind? <span className="gradient-text">Let’s talk.</span></h2>
        <p className="contact-copy">I’m open to new opportunities. If you’re building something thoughtful, I’d be glad to hear about it.</p>
        <div className="contact-methods">
          <a href={`mailto:${profile.email}`}><span><Mail size={17} /></span><span><small>EMAIL</small>{profile.email}</span><ArrowUpRight size={15} /></a>
          <a href={`tel:${profile.phoneLink}`}><span><Phone size={17} /></span><span><small>PHONE</small>{profile.phone}</span><ArrowUpRight size={15} /></a>
          <div><span><MapPin size={17} /></span><span><small>LOCATION</small>{profile.location}</span></div>
        </div>
      </div>
    </section>
  )
}
