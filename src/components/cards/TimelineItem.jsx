import { Reveal } from '../common/Reveal'

export function TimelineItem({ item, index = 0 }) {
  const { year, role, org, summary } = item

  return (
    <Reveal className="tl-item" delay={index * 100}>
      <div className="tl-dot" aria-hidden="true" />
      <div className="tl-year">{year}</div>
      <h3>{role}</h3>
      <div className="tl-org">{org}</div>
      {summary && <p>{summary}</p>}
    </Reveal>
  )
}
