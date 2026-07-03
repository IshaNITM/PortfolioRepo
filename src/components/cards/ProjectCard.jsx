import { Reveal } from '../common/Reveal'
import { TechStack } from '../common/TechStack'

export function ProjectCard({ project, index = 0 }) {
  const { tag, title, description, stack, link, linkLabel } = project

  return (
    <Reveal className="note" as="article" delay={index * 90}>
      <div className="pin" aria-hidden="true" />
      <span className="tag">{tag}</span>
      <h3>{title}</h3>
      <p>{description}</p>
      <TechStack items={stack} />
      <a href={link}>{linkLabel}</a>
    </Reveal>
  )
}
