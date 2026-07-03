import { Eyebrow } from './Eyebrow'
import { Reveal } from './Reveal'

export function SectionHeader({ eyebrow, title, subtitle, titleId, showDot = false, animated = false }) {
  return (
    <Reveal className="section-head">
      <Eyebrow showDot={showDot}>{eyebrow}</Eyebrow>
      <h2 id={titleId} className={animated ? 'title-shimmer' : ''}>
        {title}
      </h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </Reveal>
  )
}
