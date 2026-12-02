import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const links = [['Home','/'],['About','/about'],['Classes','/classes'],['Trainers','/trainers'],['Contact','/contact']]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return <header className="navbar">
    <NavLink to="/" className="brand" onClick={() => setOpen(false)}><span className="brand-icon">✚</span><span>Fit<span>Zone</span><small>TRAIN • TRANSFORM • THRIVE</small></span></NavLink>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">☰</button>
    <nav className={open ? 'nav-links show' : 'nav-links'}>
      {links.map(([label,path]) => <NavLink key={path} to={path} end={path === '/'} onClick={() => setOpen(false)}>{label}</NavLink>)}
    </nav>
    <NavLink className="nav-cta" to="/contact">Join Now <span>↗</span></NavLink>
  </header>
}