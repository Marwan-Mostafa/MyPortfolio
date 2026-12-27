import ContactForm from '../components/forms/ContactForm.jsx'
import { profile } from '../data/profile.js'
import { useLanguage } from '../i18n/language.js'

const link = 'inline-flex min-h-11 items-center font-semibold underline underline-offset-4 hover:text-on-panel focus-visible:outline-white'

export default function Contact() {
  const { t } = useLanguage()
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-panel text-white">
      <div className="mx-auto grid max-w-290 gap-12 px-5 py-18 md:grid-cols-2 lg:px-10">
        <div className="flex min-w-0 flex-col items-start gap-4.5">
          <h2 id="contact-title" className="font-heading text-[clamp(34px,4vw,48px)] leading-tight font-bold tracking-tight text-balance">
            {t.contact.title}
          </h2>
          <p className="text-lg leading-relaxed text-on-panel">{t.contact.text}</p>
          <a dir="ltr" href={`mailto:${profile.email}`} className={`${link} max-w-full text-lg break-all md:text-xl`}>
            {profile.email}
          </a>
          <div className="flex gap-7">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className={link}>
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={link}>
              LinkedIn
            </a>
          </div>
        </div>

        <ContactForm />
      </div>
    </section>
  )
}
