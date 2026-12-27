import Button from '../components/ui/Button.jsx'
import { DownloadIcon } from '../components/ui/icons.jsx'
import { profile } from '../data/profile.js'

export default function Hero() {
  const [firstName, lastName] = profile.name.split(' ')

  return (
    <section aria-labelledby="hero-title" className="mx-auto flex max-w-290 flex-col gap-10 px-5 pt-14 pb-18 md:flex-row md:items-center md:justify-between md:gap-8 lg:gap-14 lg:px-10">
      <div className="flex min-w-0 flex-1 flex-col gap-5">
        <h1 id="hero-title" className="font-name text-[clamp(58px,9vw,116px)] leading-[0.95] font-bold tracking-[-0.025em]">
          {firstName} <br />
          {lastName}
        </h1>
        <p className="flex items-center gap-3.5 font-heading text-[clamp(21px,2.2vw,28px)] font-bold text-cobalt">
          <span aria-hidden="true" className="h-0.75 w-10 bg-cobalt" />
          {profile.role}
        </p>
        <p className="max-w-[60ch] text-[clamp(17px,1.5vw,19px)] leading-relaxed text-pretty text-slate">{profile.intro}</p>
        <div className="flex flex-wrap items-center gap-3">
          <Button href="#work" className="min-h-12! px-6!">
            See my work
          </Button>
          <Button variant="secondary" href="#contact" className="min-h-12! px-6!">
            Get in touch
          </Button>
          {profile.cvUrl && (
            <Button variant="text" href={profile.cvUrl} download="Marwan-Mostafa-CV.pdf" className="px-3!">
              <DownloadIcon /> Download CV
            </Button>
          )}
        </div>
      </div>

      <img
        src={profile.portrait}
        alt={`Portrait of ${profile.name}`}
        width="600"
        height="750"
        fetchPriority="high"
        className="aspect-[4/5] h-auto w-full max-w-100 rounded-card object-cover md:w-70 md:shrink-0 lg:w-95"
      />
    </section>
  )
}
