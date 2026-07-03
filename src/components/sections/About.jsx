import { about, images, personalInfo } from '../../data/portfolioData'
import { StatChip } from '../cards/StatChip'
import { Reveal } from '../common/Reveal'
import { RichText } from '../common/RichText'
import { Section } from '../common/Section'
import { SectionHeader } from '../common/SectionHeader'

export function About() {
  return (
    <Section id="about" ariaLabelledBy="about-heading">
      <SectionHeader eyebrow={about.eyebrow} title={about.title} titleId="about-heading" />

      <div className="about-grid">
        <div className="about-grid__photo">
          <Reveal className="about-photo">
            <img
              src={images.about}
              alt={personalInfo.profileAlt}
              loading="lazy"
              decoding="async"
            />
            <div className="sticker">{about.sticker}</div>
          </Reveal>
        </div>

        <div className="about-grid__content">
          <Reveal className="about-card">
            <div className="about-card__body">
              {about.paragraphs.map((parts) => (
                <p key={parts[0].slice(0, 24)}>
                  <RichText parts={parts} />
                </p>
              ))}
            </div>

            <div className="about-stats">
              {about.stats.map((stat) => (
                <StatChip key={stat.label} value={stat.value} label={stat.label} />
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
