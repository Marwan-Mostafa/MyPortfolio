import { useRef, useState } from 'react'
import { profile } from '../../data/profile.js'
import { useLanguage } from '../../i18n/language.js'
import Button from '../ui/Button.jsx'
import Field from '../ui/Field.jsx'

// Labels and error messages are in src/i18n/strings.js, keyed by these names.
const fields = [
  { name: 'name', autoComplete: 'name', dir: 'auto', placeholder: ' ' },
  { name: 'email', type: 'email', autoComplete: 'email', dir: 'ltr' },
  { name: 'message', multiline: true, dir: 'auto', placeholder: ' ' },
]

// Records which fields are wrong, so the message follows the language.
function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = true
  if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) errors.email = true
  if (!values.message.trim()) errors.message = true
  return errors
}

// With a Formspree ID the form sends the message itself.
// Without one it opens the visitor's email app, so it never pretends to have sent anything.
export default function ContactForm() {
  const { t } = useLanguage()
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const inputs = useRef({})

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const values = Object.fromEntries(new FormData(form))
    const found = validate(values)
    setErrors(found)

    const firstInvalid = fields.find((field) => found[field.name])
    if (firstInvalid) {
      setStatus('idle')
      inputs.current[firstInvalid.name].focus()
      return
    }

    if (!profile.formspreeId) {
      const subject = encodeURIComponent(t.form.subject(values.name))
      const body = encodeURIComponent(`${values.message}\n\n${values.name}\n${values.email}`)
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
      setStatus('opened')
      return
    }

    setStatus('sending')
    try {
      const response = await fetch(`https://formspree.io/f/${profile.formspreeId}`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      })
      if (!response.ok) throw new Error(`Formspree returned ${response.status}`)
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  // Once an error is showing, it goes away as soon as the field is corrected.
  function handleChange(event) {
    const { name } = event.target
    if (!errors[name]) return
    const values = Object.fromEntries(new FormData(event.currentTarget))
    setErrors({ ...errors, [name]: validate(values)[name] })
  }

  const messages = {
    idle: '',
    sending: t.form.sending,
    sent: t.form.sent,
    opened: t.form.opened(profile.email),
    failed: t.form.failed(profile.email),
  }

  return (
    <form noValidate onSubmit={handleSubmit} onChange={handleChange} aria-label={t.form.label} className="flex flex-col gap-4 rounded-control bg-paper p-5 text-ink md:p-7">
      {fields.map(({ name, ...field }) => (
        <Field
          key={name}
          name={name}
          required
          label={t.form[name]}
          error={errors[name] && t.form.errors[name]}
          ref={(element) => {
            inputs.current[name] = element
          }}
          {...field}
        />
      ))}

      {/* Hidden from people. Bots fill it in, and Formspree then drops the message. */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <Button type="submit" disabled={status === 'sending'} className="min-h-13!">
        {profile.formspreeId ? t.form.send : t.form.openApp}
      </Button>

      <p role="status" className={`text-sm empty:-mt-4 ${status === 'failed' ? 'text-danger' : 'text-slate'}`}>
        {messages[status]}
      </p>
    </form>
  )
}
