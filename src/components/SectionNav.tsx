import { useEffect, useState } from 'react'

export interface SectionLink { id: string; label: string }

/** Sticky sub-navigation that sits below a page's hero and jumps to sections on the same page. */
export default function SectionNav({ links }: { links: SectionLink[] }) {
  const [active, setActive] = useState<string>('')

  useEffect(() => {
    const els = links.map((l) => document.getElementById(l.id)).filter((e): e is HTMLElement => !!e)
    const onScroll = () => {
      // The active section is the last one whose top has passed the sticky bar.
      const line = 120
      let current = ''
      for (const el of els) if (el.getBoundingClientRect().top <= line) current = el.id
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [links])

  return (
    <nav className="subnav" aria-label="On this page">
      <ul className="subnav__list">
        {links.map((l, i) => (
          <li key={l.id}>
            <a href={`#${l.id}`} className="subnav__link" aria-current={active === l.id ? 'true' : undefined}>
              <span className="subnav__num">{String(i + 1).padStart(2, '0')}</span>
              <span className="subnav__label">{l.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
