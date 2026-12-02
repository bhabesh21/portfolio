import { ArrowUpRight, Github, Linkedin } from 'lucide-react'
import { profile } from '../../data/portfolio.js'
import './Footer.css'

const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main section-shell">
        <div className="footer-brand-block">
          <a className="brand footer-brand" href="#home"><span className="brand-mark">BM<span>.</span></span><span className="brand-name">{profile.name}<small>{profile.role.toUpperCase()}</small></span></a>
          <p>Building scalable web applications and modern digital experiences.</p>
        </div>
        <div className="footer-navigation">
          <h2>QUICK NAVIGATION</h2>
          <nav aria-label="Footer navigation">
            {navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
          </nav>
        </div>
        <div className="footer-social">
          <h2>CONNECT</h2>
          <a href={`mailto:${profile.email}`}><span><ArrowUpRight size={14} /> Email</span></a>
          {profile.githubUrl
            ? <a href={profile.githubUrl} target="_blank" rel="noreferrer"><Github size={15} /> GitHub</a>
            : <span className="footer-social-unavailable" aria-label="GitHub profile link not provided"><Github size={15} /> GitHub</span>}
          {profile.linkedinUrl
            ? <a href={profile.linkedinUrl} target="_blank" rel="noreferrer"><Linkedin size={15} /> LinkedIn</a>
            : <span className="footer-social-unavailable" aria-label="LinkedIn profile link not provided"><Linkedin size={15} /> LinkedIn</span>}
        </div>
      </div>
      <div className="footer-bottom section-shell">
        <span>© 2026 Bhabesh Mohapatra</span>
        <span>DESIGNED &amp; BUILT WITH CARE</span>
        <a href="#home">BACK TO TOP ↑</a>
      </div>
    </footer>
  )
}
