import ContactForm from '../components/forms/ContactForm.jsx'
import TextLink from '../components/ui/TextLink.jsx'
import { profile } from '../data/profile.js'
import { useLanguage } from '../i18n/language.js'

export default function Contact() {
  const { t } = useLanguage()

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-panel text-white">
      <div className="container-page grid gap-10 py-16 lg:grid-cols-[1.2fr_1fr] lg:gap-20 lg:py-30">
        <div className="flex min-w-0 flex-col items-start gap-5">
          <h2 id="contact-title" className="font-heading text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.08] font-extrabold tracking-[-0.04em] text-balance rtl:leading-[1.3]">
            {t.contact.title}
          </h2>
          <p className="text-xl leading-relaxed">{t.contact.text}</p>
          <TextLink dir="ltr" href={`mailto:${profile.email}`} className="max-w-full font-heading text-[clamp(1.0625rem,1.8vw,1.625rem)] font-bold! tracking-[-0.02em]">
            {profile.email}
          </TextLink>
        </div>

        <ContactForm />
      </div>
    </section>
  )
}
