import { useState } from 'react'
import { Button } from '../common/Button'
import { FormSuccess } from './FormSuccess'

const FORM_FIELDS = [
  { id: 'name', label: 'Name', type: 'text', autoComplete: 'name' },
  { id: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
]

export function ContactForm({ onSuccess }) {
  const [sent, setSent] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()

    const button = event.currentTarget.querySelector('button[type="submit"]')
    if (button) {
      const rect = button.getBoundingClientRect()
      onSuccess(rect.left + rect.width / 2, rect.top + rect.height / 2)
    }

    setSent(true)
  }

  if (sent) {
    return <FormSuccess />
  }

  return (
    <form className="contact-form layer-above" onSubmit={handleSubmit} noValidate>
      {FORM_FIELDS.map(({ id, label, type, autoComplete }) => (
        <div key={id} className="field">
          <label htmlFor={id}>{label}</label>
          <input id={id} name={id} type={type} required autoComplete={autoComplete} />
        </div>
      ))}

      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" required />
      </div>

      <Button type="submit" variant="primary" className="btn-block">
        Send message 🚀
      </Button>
    </form>
  )
}
