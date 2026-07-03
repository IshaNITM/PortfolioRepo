import { contact } from '../../data/portfolioData'
import { Eyebrow } from '../common/Eyebrow'

export function ContactInfo() {
  return (
    <div className="contact-info layer-above">
      <Eyebrow>{contact.eyebrow}</Eyebrow>
      <h2 id="contact-heading" className="contact-heading">
        {contact.title}
      </h2>
      <p>{contact.description}</p>

      <ul className="contact-list">
        {contact.links.map((link) => (
          <li key={link.label}>
            <span className="ico" aria-hidden="true">
              {link.icon}
            </span>
            {link.href ? (
              <a
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
              >
                {link.value}
              </a>
            ) : (
              <span>{link.value}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
