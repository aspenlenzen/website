import { Link, NavLink } from 'react-router-dom'
import { NAV } from '../data/site'

export default function Nav() {
  return (
    <nav className="nav" aria-label="Primary">
      <Link to="/" className="nav__brand">
        <img src="/assets/owl_wax_seal.png" alt="" />
        <span>ASPEN</span>
      </Link>
      <div className="nav__links">
        {NAV.map((n) => (
          <NavLink key={n.to} to={n.to} end={n.end} className="nav__link">
            {n.label}
          </NavLink>
        ))}
      </div>
      <a href="#contact" className="btn-pill">Let's talk</a>
    </nav>
  )
}
