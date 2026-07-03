import { skills } from '../../data/portfolioData'
import { Reveal } from '../common/Reveal'
import { Section } from '../common/Section'
import { SectionHeader } from '../common/SectionHeader'

export function Skills() {
  return (
    <Section id="skills" ariaLabelledBy="skills-heading">
      <SectionHeader
        eyebrow={skills.eyebrow}
        title={skills.title}
        titleId="skills-heading"
        animated
      />

      <Reveal className="chip-cloud">
        {skills.items.map((skill, index) => (
          <span
            key={skill}
            className="pill pill--stagger"
            style={{ '--pill-index': index }}
          >
            {skill}
          </span>
        ))}
      </Reveal>
    </Section>
  )
}
