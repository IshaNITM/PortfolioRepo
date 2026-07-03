import { Blob } from '../common/Blob'
import { Reveal } from '../common/Reveal'
import { Section } from '../common/Section'
import { ContactForm } from '../contact/ContactForm'
import { ContactInfo } from '../contact/ContactInfo'

export function Contact({ onSubmitSuccess }) {
  return (
    <Section id="contact" ariaLabelledBy="contact-heading">
      <Reveal className="contact-card">
        <Blob className="blob-c" />
        <ContactInfo />
        <ContactForm onSuccess={onSubmitSuccess} />
      </Reveal>
    </Section>
  )
}
