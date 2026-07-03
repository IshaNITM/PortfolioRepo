import { experience, experienceSection } from '../../data/portfolioData'
import { TimelineItem } from '../cards/TimelineItem'
import { Section } from '../common/Section'
import { SectionHeader } from '../common/SectionHeader'

export function Experience() {
  return (
    <Section id="experience" ariaLabelledBy="experience-heading">
      <SectionHeader
        eyebrow={experienceSection.eyebrow}
        title={experienceSection.title}
        titleId="experience-heading"
        animated
      />

      <div className="timeline">
        {experience.map((item, index) => (
          <TimelineItem key={`${item.role}-${item.year}`} item={item} index={index} />
        ))}
      </div>
    </Section>
  )
}
