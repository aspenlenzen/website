import { NavLink } from 'react-router-dom'
import { CONTACT_EMAIL, LINKS, NAV } from '../data/site'
import { SendIcon } from './Icons'

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="footer__grid">
        <div className="footer__contact">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <h2>Let's get in touch.</h2>
            <p>Have a project in mind or just want to say hi? I'd love to hear from you.</p>
          </div>
          <a className="footer__send" href={`mailto:${CONTACT_EMAIL}`}>
            Send Message <SendIcon />
          </a>
        </div>
        <div className="footer__links">
          <div>
            <div className="footer__heading">Pages</div>
            <div className="footer__list">
              {NAV.map((n) => (
                <NavLink key={n.to} to={n.to} end={n.end}>{n.label}</NavLink>
              ))}
            </div>
          </div>
          <div>
            <div className="footer__heading">Elsewhere</div>
            <div className="footer__list">
              <a href={LINKS.linkedin}>LinkedIn</a>
              <a href={LINKS.medium}>Medium</a>
              <a href={LINKS.instagram}>Instagram</a>
            </div>
          </div>
          <div>
            <div className="footer__heading">Contact</div>
            <div className="footer__list"><span>Connecticut, United States</span></div>
          </div>
        </div>
      </div>
    </footer>
  )
}
