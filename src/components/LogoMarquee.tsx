import { LOGOS } from '../data/site'

/** "Organizations I've Partnered With" — shared by Home and Resume so they stay identical. */
export default function LogoMarquee() {
  const set = (hidden: boolean) => (
    <div className="marquee__set" aria-hidden={hidden || undefined}>
      <div className="marquee__item marquee__item--invert">
        <img src="/assets/logos/kings-college.webp" alt={hidden ? '' : "The King's College, New York City"} />
      </div>
      {LOGOS.map((l) => (
        <div className="marquee__item" key={l.src}>
          <img src={l.src} alt={hidden ? '' : l.alt} />
        </div>
      ))}
    </div>
  )
  return (
    <section className="marquee" aria-label="Organizations I've partnered with">
      <div className="marquee__label">Organizations I've Partnered With</div>
      <div className="marquee__viewport">
        <div className="marquee__track">
          {set(false)}
          {set(true)}
        </div>
      </div>
    </section>
  )
}
