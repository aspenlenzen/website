import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import Nav from './Nav'

interface Props {
  eyebrow: string
  title: string
  /** Title size as a share of the left column's width, in container-query units. */
  titleScale: number
  titleColor?: string
  /** Optional second line, scaled to the exact width of the title. */
  subname?: string
  photo: string
  photoAlt?: string
  photoPosition?: string
  photoZoom?: number
  photoFallback?: string
  /** Optional wider max-width for the right-hand text column (desktop only). */
  rightMaxWidth?: number
  children: ReactNode
}

export default function HeroBand({
  eyebrow, title, titleScale, titleColor, subname, photo, photoAlt = '',
  photoPosition = '50% 50%', photoZoom = 1, photoFallback, rightMaxWidth, children,
}: Props) {
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subRef = useRef<HTMLDivElement>(null)

  // Stretch the sub-name so it spans exactly the width of the big title.
  useEffect(() => {
    const h1 = titleRef.current
    const sub = subRef.current
    if (!h1 || !sub) return
    const width = (el: HTMLElement) => {
      const r = document.createRange()
      r.selectNodeContents(el)
      return r.getBoundingClientRect().width
    }
    const fit = () => {
      const target = width(h1)
      if (!target) return
      sub.style.fontSize = '100px'
      const natural = width(sub)
      if (natural) sub.style.fontSize = `${(100 * target) / natural}px`
    }
    const ro = new ResizeObserver(fit)
    ro.observe(h1)
    document.fonts?.ready.then(fit)
    fit()
    return () => ro.disconnect()
  }, [title, subname])

  const titleStyle: CSSProperties = {
    fontSize: `clamp(36px, ${titleScale}cqw, 120px)`,
    ...(titleColor ? { color: titleColor } : null),
  }

  return (
    <header className="hero-band">
      <img className="hero-band__texture" src="/assets/hero_texture_cement.jpg" alt="" />
      <div className="hero-band__wash" />
      <div className="shell">
        <Nav />
        <div className="hero">
          <div className="hero__left">
            <div className="hero__eyebrow">{eyebrow}</div>
            <h1 className="hero__title" ref={titleRef} style={titleStyle}>{title}</h1>
            {subname && <div className="hero__subname" ref={subRef}>{subname}</div>}
          </div>
          <div className="hero__photo" style={photoFallback ? { background: photoFallback } : undefined}>
            <img
              src={photo}
              alt={photoAlt}
              style={{ objectPosition: photoPosition, transform: photoZoom !== 1 ? `scale(${photoZoom})` : undefined }}
            />
          </div>
          <div className="hero__right" style={rightMaxWidth ? ({ '--hero-right-max': `${rightMaxWidth}px` } as CSSProperties) : undefined}>{children}</div>
        </div>
      </div>
    </header>
  )
}
