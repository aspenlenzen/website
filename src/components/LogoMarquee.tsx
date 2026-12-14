import { LOGOS } from '../data/site'

/** "Organizations I've Partnered With" — shared by Home and Resume so they stay identical. */
export default function LogoMarquee({ tight = false }: { tight?: boolean }) {
  const set = (hidden: boolean) => (
    <div className="marquee__set" aria-hidden={hidden || undefined}>
      {LOGOS.map((l) => (
        <div className={l.invert ? 'marquee__item marquee__item--invert' : 'marquee__item'} key={l.src}>
          <img src={l.src} alt={hidden ? '' : l.alt} />
        </div>
      ))}
    </div>
  )
  return (
    <section className={tight ? 'marquee marquee--tight' : 'marquee'} aria-label="Organizations I've partnered with">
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
