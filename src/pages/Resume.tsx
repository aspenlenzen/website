import HeroBand from '../components/HeroBand'
import LogoMarquee from '../components/LogoMarquee'
import SectionNav from '../components/SectionNav'
import { CERTIFICATIONS } from '../data/site'
import { COMPETENCIES, JOBS, TOOLS } from '../data/resume'

const SECTIONS = [
  { id: 'tools', label: 'Tools & Skills' },
  { id: 'competencies', label: 'Core Competencies' },
  { id: 'experience', label: 'Work Experience' },
  { id: 'education', label: 'Education' },
]

export default function Resume() {
  return (
    <main>
      <HeroBand
        eyebrow="My"
        title="Résumé"
        titleScale={23}
        photo="/assets/photo_one_world_trade.jpg"
        photoAlt="One World Trade Center"
        photoPosition="63% 50%"
        rightMaxWidth={480}
      >
        <h2 className="hero__heading" style={{ fontSize: 'clamp(32px, 3.6vw, 50px)' }}>Connecting <i>People</i> &amp; Ideas</h2>
        <p className="hero__copy" style={{ fontSize: 'clamp(17px, 1.5vw, 21px)', lineHeight: 1.7, marginTop: 24 }}>
          Goal-oriented project manager with experience at Fortune 100s, nonprofits, venture studios, and small businesses.
        </p>
      </HeroBand>

      <SectionNav links={SECTIONS} />

      <section className="section" style={{ paddingTop: 96 }}>
        <div className="about about--flip">
          <div className="about__text">
            <h2 id="tools" className="section-title" style={{ fontSize: 36, lineHeight: 1.15, marginBottom: 22 }}>Tools &amp; Skills</h2>
            <ul className="cert-list" style={{ listStyle: 'none', padding: 0, gap: 10, marginBottom: 44 }}>
              {CERTIFICATIONS.map((c) => (
                <li className="cert" key={c.name}>
                  <span className="cert__name" style={{ fontSize: 12 }}>{c.name}</span>
                  <span className="cert__date" style={{ fontSize: 12 }}>{c.date}</span>
                </li>
              ))}
            </ul>
            <ul className="chip-row" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {TOOLS.map((t) => (
                <li className="tag-chip" key={t.name}>
                  {t.icon && <img src={t.icon} alt="" onError={(e) => { e.currentTarget.style.display = 'none' }} />}
                  {t.name}
                </li>
              ))}
            </ul>
            <h2 id="competencies" className="section-title" style={{ margin: '40px 0 22px' }}>Core Competencies</h2>
            <ul className="chip-row" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {COMPETENCIES.map((c) => <li className="tag-chip" key={c}>{c}</li>)}
            </ul>
          </div>
          <div className="about__photo">
            <img src="/assets/photo_resume_atrium.jpg" alt="Museum atrium with glass roof" />
          </div>
        </div>
      </section>

      <LogoMarquee />

      <section className="section" style={{ paddingTop: 96, paddingBottom: 96 }}>
        <h2 id="experience" className="section-title" style={{ textAlign: 'center', marginBottom: 40 }}>Work Experience</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 44 }}>
          {JOBS.map((job) => (
            <article className="job" key={job.role + job.org}>
              <div>
                <h3 className="job__role">{job.role}</h3>
                <div className="job__org">{job.org}</div>
              </div>
              <div>
                <div className="job__dates">{job.dates}</div>
                {job.bullets.length > 0 && (
                  <ul className="job__bullets">
                    {job.bullets.map((b) => <li key={b}>{b}</li>)}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 24, paddingBottom: 128, textAlign: 'center' }}>
        <h2 className="section-title" style={{ fontSize: 52, marginBottom: 40 }}>Education</h2>
        <div style={{ fontSize: 20, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-forest)' }}>
          The King’s College
        </div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(26px, 4vw, 40px)', lineHeight: 1.25, color: 'var(--accent)', marginTop: 24 }}>
          B.S. Religious and Theological Studies
        </div>
        <div style={{ fontSize: 19, lineHeight: 1.75, color: 'var(--color-moss)', marginTop: 10 }}>Minors: History &amp; Philosophy</div>
      </section>
    </main>
  )
}
