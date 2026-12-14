import { LINKS } from '../data/site'
import { InstagramIcon, LinkedInIcon, MediumIcon } from './Icons'

export default function Socials() {
  return (
    <div className="socials">
      <a href={LINKS.linkedin} aria-label="LinkedIn"><LinkedInIcon /></a>
      <a href={LINKS.medium} aria-label="Medium"><MediumIcon /></a>
      <a href={LINKS.instagram} aria-label="Instagram"><InstagramIcon /></a>
    </div>
  )
}
