import { projects, work } from '../../data/portfolioData'
import { ProjectCard } from '../cards/ProjectCard'
import { Section } from '../common/Section'
import { SectionHeader } from '../common/SectionHeader'
import { StaggerGroup } from '../common/StaggerGroup'

export function Work() {
  return (
    <Section id="work" ariaLabelledBy="work-heading">
      <SectionHeader
        eyebrow={work.eyebrow}
        title={work.title}
        subtitle={work.subtitle}
        titleId="work-heading"
        animated
      />

      <StaggerGroup className="board">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </StaggerGroup>
    </Section>
  )
}
