import { Link } from 'react-router-dom'
import HeroBand from '../components/HeroBand'
import LogoMarquee from '../components/LogoMarquee'
import Socials from '../components/Socials'
import { CERTIFICATIONS } from '../data/site'
import { useScrollReveal } from '../hooks'

const STATS = [
  { number: '7+', label: 'Years of experience' },
  { number: '20+', label: 'Organizations partnered with' },
  { number: '30+', label: 'Airtable bases built' },
  { number: '4', label: 'Certifications' },
]

export default function Home() {
  const cardsRef = useScrollReveal<HTMLDivElement>()

  return (
    <main style={{ fontFamily: 'var(--font-body)' }}>
      <HeroBand
        eyebrow="Hey, My name is"
        title="Aspen"
        titleScale={27}
        subname="Scafa Lenzen"
        photo="/assets/hero_bw_v2.jpg"
        photoAlt="Aspen"
        photoPosition="6% 100%"
        photoZoom={1}
      >
        <h2 className="hero__heading">Connecting <i>People</i> &amp; Ideas</h2>
        <p className="hero__copy">
          I bring people and ideas together, create the systems that help them flourish and make it easier for good
          work to happen so people and programs can thrive.
        </p>
        <Socials />
      </HeroBand>

      <section id="about" className="section" style={{ paddingTop: 128 }}>
        <div className="about">
          <div className="about__text">
            <h2 className="section-title" style={{ marginBottom: 22 }}>About Me</h2>
            <p className="about__body" style={{ marginBottom: 20 }}>
              Hi, I'm Aspen. I'm a mission-driven Program Manager who partners with nonprofits, global enterprises, and
              startups to lead cross-functional teams through the full program lifecycle, from Agile delivery to change
              management and risk mitigation.
            </p>
            <p className="about__body" style={{ marginBottom: 28 }}>
              I'm skilled at stewarding multimillion-dollar budgets and designing systems that reduce friction, increase
              capacity, and help people and programs thrive. I live in Connecticut with my husband Will, our puppy Suki,
              and our cats, Toast and Duck.
            </p>
            <ul className="cert-list" style={{ listStyle: 'none', padding: 0 }}>
              {CERTIFICATIONS.map((c) => (
                <li className="cert" key={c.name}>
                  <span className="cert__name">{c.name}</span>
                  <span className="cert__date">{c.date}</span>
                </li>
              ))}
            </ul>
            <div className="stats">
              {STATS.map((s) => (
                <div key={s.label}>
                  <div className="stat__num">{s.number}</div>
                  <div className="stat__label">{s.label}</div>
                </div>
              ))}
            </div>
            <div className="ctas">
              <Link to="/resume" className="btn-cta btn-cta--forest">Resume →</Link>
              <Link to="/consulting" className="btn-cta btn-cta--rust">Freelance Consulting →</Link>
            </div>
          </div>
          <div className="about__photo">
            <img src="/assets/photo_home_sky.jpg" alt="Sailboat and the Statue of Liberty under a stormy sky" />
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 136 }}>
        <h2 className="section-title" style={{ textAlign: 'center', marginBottom: 56 }}>What I Do</h2>
        <div className="cards" ref={cardsRef}>
          <div className="cards__row">
            <article className="card card--big" data-reveal>
              <div className="card--big__text">
                <span className="card__pill" style={{ background: 'rgba(245,241,232,0.18)', color: 'var(--color-cream)' }}>Curiosity</span>
                <h3 style={{ fontSize: 34, lineHeight: 1.2, letterSpacing: '0.01em', color: 'var(--color-cream)' }}>Curiosity &amp; Adventure</h3>
                <p className="card__body" style={{ color: '#F0E6D6' }}>
                  I love learning. Whether I'm picking up a new tool or software, getting lost in a book, or stumbling
                  across a fascinating podcast, I'm always looking for something new to explore or understand and test
                  and grow my skillset.
                </p>
              </div>
              <img src="/assets/garden_of_the_gods.jpg" alt="Red rock spires at Garden of the Gods" />
            </article>
            <article className="card card--white" data-reveal>
              <span className="card__pill" style={{ background: 'rgba(138,106,69,0.1)', color: 'var(--accent)' }}>Community</span>
              <h3 className="card__title" style={{ color: 'var(--accent)' }}>Connection <br />Through Community</h3>
              <p className="card__body">
                Whether I'm coordinating a global program or planning a hiking trip with friends, I'm happiest when I'm
                bringing people together. I believe the best experiences and organizations are built on bringing people
                together who are passionate about the same thing and where there's a genuine investment in the people
                involved.
              </p>
            </article>
          </div>
          <div className="cards__grid">
            <article className="card card--tint" data-reveal>
              <span className="card__pill" style={{ background: 'rgba(65,69,34,0.12)', color: 'var(--color-forest)' }}>People</span>
              <h3 className="card__title" style={{ color: 'var(--color-forest)' }}>People First</h3>
              <p className="card__body">
                Everything I do comes back to the people behind the work. I'm drawn to building programs and systems
                that reduce friction and create space for people to do their best work and thrive while doing so.
              </p>
            </article>
            <article className="card card--dark" data-reveal>
              <span className="card__pill" style={{ background: 'rgba(245,241,232,0.14)', color: 'var(--color-cream)' }}>Systems</span>
              <h3 className="card__title" style={{ color: 'var(--color-tan)' }}>Systems &amp; Operations</h3>
              <p className="card__body" style={{ color: '#E8DFCF' }}>
                Designing repeatable systems in Airtable, Notion, and Zapier that reduce friction and increase capacity
                across teams.
              </p>
            </article>
            <article className="card card--tint" data-reveal>
              <span className="card__pill" style={{ background: 'rgba(138,106,69,0.12)', color: 'var(--accent)' }}>Risk</span>
              <h3 className="card__title" style={{ color: 'var(--accent)' }}>Change &amp; Risk Management</h3>
              <p className="card__body">
                Stewarding multimillion-dollar budgets and guiding teams through change with structured risk
                mitigation and honest planning.
              </p>
            </article>
          </div>
        </div>
      </section>

      <LogoMarquee />
    </main>
  )
}
