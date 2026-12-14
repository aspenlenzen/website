import { useEffect, useMemo, useRef, useState } from 'react'
import HeroBand from '../components/HeroBand'
import { caseStudies, PLACEHOLDER, type CaseStudy } from '../data/caseStudies'
import { TESTIMONIALS } from '../data/testimonials'

const COMPANY_TAG_ORDER = ['Venture Capital', 'Woman Owned', 'Creative Services', 'E-Commerce']
const txt = (v?: string) => (v === PLACEHOLDER ? 'Coming Soon' : v ?? '')
const isStub = (cs: CaseStudy) =>
  cs.sections.every((s) => !s.beforeAfter && !s.solutions && !s.impact && (s.paragraphs ?? []).every((p) => p === PLACEHOLDER))

/** The two longest quotes go in the big rust card, the next two in the white card, the rest rotate below. */
const byLength = TESTIMONIALS.slice().sort((a, b) => b.quote.length - a.quote.length)
const POOLS = [byLength.slice(0, 2), byLength.slice(2, 4), byLength.slice(4)]

interface SlotStyle { bg: string; text: string; name: string; sub: string; big?: boolean }
const SLOTS: SlotStyle[] = [
  { bg: 'var(--color-rust)', text: '#F0E6D6', name: 'var(--color-cream)', sub: '#F0E6D6', big: true },
  { bg: 'var(--color-card-white)', text: 'var(--color-ink)', name: 'var(--color-olive)', sub: 'var(--color-ink)' },
  { bg: 'var(--color-card-light)', text: 'var(--color-ink)', name: 'var(--color-olive)', sub: 'var(--color-ink)' },
  { bg: 'var(--color-forest)', text: '#E8DFCF', name: 'var(--color-tan)', sub: '#E8DFCF' },
  { bg: 'var(--color-card-light)', text: 'var(--color-ink)', name: 'var(--color-olive)', sub: 'var(--color-ink)' },
]

function slotQuote(i: number, offset: number) {
  const pool = POOLS[i < 2 ? i : 2]
  const base = i < 2 ? 0 : i - 2
  return pool[(base + offset) % pool.length]
}

function Testimonials() {
  // Each card flips over in turn, every 8s, and swaps its quote at the halfway point.
  const [offsets, setOffsets] = useState([0, 0, 0, 0, 0])
  const [turns, setTurns] = useState([0, 0, 0, 0, 0])
  const [flipped, setFlipped] = useState([false, false, false, false, false])

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let counter = 0
    let swap: ReturnType<typeof setTimeout> | undefined
    const interval = setInterval(() => {
      const i = counter++ % 5
      setTurns((t) => t.map((v, idx) => (idx === i ? v + 1 : v)))
      swap = setTimeout(() => {
        setOffsets((o) => o.map((v, idx) => (idx === i ? v + (i < 2 ? 1 : 2) : v)))
        setFlipped((f) => f.map((v, idx) => (idx === i ? !v : v)))
      }, 900)
    }, 8000)
    return () => { clearInterval(interval); clearTimeout(swap) }
  }, [])

  const card = (i: number) => {
    const t = slotQuote(i, offsets[i])
    const s = SLOTS[i]
    return (
      <figure
        key={i}
        className="testi"
        style={{
          background: s.bg, margin: 0,
          flex: i === 0 ? '1.6 1 0' : i === 1 ? '1 1 0' : undefined,
          transform: `perspective(1200px) rotateY(${turns[i] * 180}deg)`,
        }}
      >
        <div className="testi__face" style={{ transform: flipped[i] ? 'rotateY(180deg)' : 'none' }}>
          <blockquote className="testi__quote" style={{ margin: 0, color: s.text, fontSize: s.big ? 16 : 14 }}>{t.quote}</blockquote>
          <figcaption>
            <div className="testi__name" style={{ color: s.name }}>{t.name}</div>
            <div className="testi__title" style={{ color: s.sub }}>{t.title}</div>
          </figcaption>
        </div>
      </figure>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, marginBottom: 32 }}>
      <div className="testi-row">{card(0)}{card(1)}</div>
      <div className="testi-grid">{card(2)}{card(3)}{card(4)}</div>
    </div>
  )
}

function CaseStudyDialog({ cs, onClose }: { cs: CaseStudy; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    ref.current?.focus()
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="overlay" onClick={onClose}>
      <div className="dialog" role="dialog" aria-modal="true" aria-label={`${cs.client} case study`} tabIndex={-1} ref={ref} onClick={(e) => e.stopPropagation()}>
        <div className="dialog__head">
          <h2 className="dialog__title">{cs.client}</h2>
          <button className="dialog__close" onClick={onClose}>Close ✕</button>
        </div>
        <p style={{ fontSize: 15, lineHeight: 1.65, margin: '20px 0 0' }}>{txt(cs.company)}</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 48, marginTop: 48 }}>
          {cs.sections.map((s) => (
            <section key={s.num + s.title}>
              <div className="dialog__section-head">
                <span className="dialog__num">{s.num}</span>
                <h3 className="dialog__section-title">{s.title}</h3>
              </div>
              {(s.paragraphs ?? []).map((p, i) => <p className="para" key={i}>{txt(p)}</p>)}
              {s.beforeAfter && (
                <div className="two-col">
                  <div>
                    <div className="cs-label" style={{ marginBottom: 12 }}>Before</div>
                    <ul>{s.beforeAfter.before.map((b) => <li key={b}>{b}</li>)}</ul>
                  </div>
                  <div>
                    <div className="cs-label" style={{ marginBottom: 12, color: '#6F6A55' }}>Needed</div>
                    <ul>{s.beforeAfter.needed.map((b) => <li key={b}>{b}</li>)}</ul>
                  </div>
                </div>
              )}
              {s.solutions && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                  {s.solutions.map(([title, body]) => (
                    <div key={title} style={{ display: 'grid', gridTemplateColumns: '24px 1fr', gap: 12 }}>
                      <span style={{ color: 'var(--accent)' }} aria-hidden="true">→</span>
                      <div>
                        <div style={{ fontSize: 15, color: 'var(--color-olive)', marginBottom: 4 }}>{title}</div>
                        <p className="cs-text">{body}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {s.impact && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16, margin: '8px 0 14px' }}>
                  {s.impact.map(([title, body]) => (
                    <div key={title} style={{ borderLeft: '2px solid var(--color-taupe)', paddingLeft: 16 }}>
                      <div className="dialog__num" style={{ marginBottom: 4 }}>{title}</div>
                      <p className="cs-text">{body}</p>
                    </div>
                  ))}
                </div>
              )}
              {(s.paragraphsAfter ?? []).map((p, i) => <p className="para" key={i}>{txt(p)}</p>)}
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Consulting() {
  const [selected, setSelected] = useState<string[]>([])
  const [expanded, setExpanded] = useState(false)
  const [openId, setOpenId] = useState<string | null>(null)

  const companyTags = useMemo(() =>
    Array.from(new Set(caseStudies.flatMap((c) => c.tags.company))).sort((a, b) => {
      const ia = COMPANY_TAG_ORDER.indexOf(a), ib = COMPANY_TAG_ORDER.indexOf(b)
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib)
    }), [])
  const contractTags = useMemo(() => Array.from(new Set(caseStudies.flatMap((c) => c.tags.contract))), [])

  const allVisible = caseStudies
    .filter((c) => selected.every((t) => c.tags.company.includes(t) || c.tags.contract.includes(t)))
    .sort((a, b) => (b.sortKey ?? '').localeCompare(a.sortKey ?? ''))
  const visible = expanded ? allVisible : allVisible.slice(0, 6)
  const open = caseStudies.find((c) => c.id === openId)

  const toggle = (t: string) =>
    setSelected((s) => (s.includes(t) ? s.filter((x) => x !== t) : [...s, t]))

  const chip = (t: string, kind: 'company' | 'contract') => (
    <button key={t} className={`filter-chip filter-chip--${kind}`} aria-pressed={selected.includes(t)} onClick={() => toggle(t)}>
      {t}
    </button>
  )

  return (
    <>
      <HeroBand
        eyebrow="My"
        title="Consulting"
        titleScale={15.2}
        titleColor="var(--color-forest-green)"
        photo="/assets/garden_of_the_gods.jpg"
        photoPosition="38% 50%"
        photoFallback="var(--color-taupe)"
      >
        <h2 className="hero__heading" style={{ color: 'var(--color-forest-green)' }}>Independent Consulting</h2>
        <p className="hero__copy">
          I partner with founders and small teams to turn operational chaos into systems, building custom Airtable
          databases and internal tools, designing operations and program workflows, and helping customers and
          communities connect.
        </p>
      </HeroBand>

      <main id="main" style={{ paddingBottom: 104 }}>
        <div className="shell">
          <section id="testimonials" style={{ paddingTop: 64 }}>
            <div className="section-head" style={{ marginBottom: 40 }}>
              <h2>Testimonials</h2>
              <hr />
            </div>
            <Testimonials />
          </section>

          <div className="section-head" style={{ margin: '64px 0 40px' }}>
            <h2>Client Work</h2>
            <hr />
          </div>

          <div className="filters">
            <div className="filters__group">
              <span className="filters__label">Company Type</span>
              <div className="filters__chips">{companyTags.map((t) => chip(t, 'company'))}</div>
            </div>
            <div className="filters__group">
              <span className="filters__label">Contract Type</span>
              <div className="filters__chips">{contractTags.map((t) => chip(t, 'contract'))}</div>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: 24 }}>
            <button className={`link-btn${selected.length ? ' link-btn--active' : ''}`} onClick={() => setSelected([])}>
              Clear all filters ✕
            </button>
          </div>
        </div>

        <div className="gallery">
          {visible.map((cs) => {
            const readable = !isStub(cs)
            const body = (
              <>
                <div className="cs-card__logo">
                  {cs.logo
                    ? <img src={cs.logo} alt={cs.logoLabel ?? cs.client} style={cs.logoScale ? { transform: `scale(${Math.min(cs.logoScale, 1.35)})` } : undefined} />
                    : <span>{cs.client}</span>}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div className="cs-card__dates">{txt(cs.dates)}</div>
                  <div className="cs-chips">{cs.tags.company.map((c) => <span key={c} className="cs-chip cs-chip--company">{c}</span>)}</div>
                  <div className="cs-chips">{cs.tags.contract.map((c) => <span key={c} className="cs-chip cs-chip--contract">{c}</span>)}</div>
                </div>
                <div>
                  <div className="cs-label">The Client</div>
                  <p className="cs-text">{txt(cs.company)}</p>
                </div>
                <div>
                  <div className="cs-label">The Challenge</div>
                  <p className="cs-text">{txt(cs.problem)}</p>
                </div>
                {readable && <div className="cs-more">Read More →</div>}
              </>
            )
            return readable ? (
              <button key={cs.id} className="cs-card" data-readable="true" onClick={() => setOpenId(cs.id)} aria-label={`Read the ${cs.client} case study`}>
                {body}
              </button>
            ) : (
              <div key={cs.id} className="cs-card">{body}</div>
            )
          })}
        </div>

        {allVisible.length > 6 && (
          <div style={{ maxWidth: 1280, margin: '0 auto', padding: '72px 48px 0', display: 'flex', justifyContent: 'center' }}>
            <button
              className="btn-pill"
              style={{ background: 'none', color: 'var(--color-forest)', borderColor: 'var(--accent)', fontSize: 14, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '10px 24px' }}
              onClick={() => setExpanded((e) => !e)}
            >
              {expanded ? 'Show Less ↑' : 'Show More ↓'}
            </button>
          </div>
        )}
      </main>

      {open && <CaseStudyDialog cs={open} onClose={() => setOpenId(null)} />}
    </>
  )
}
