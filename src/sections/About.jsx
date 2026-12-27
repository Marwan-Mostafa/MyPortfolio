import { profile } from '../data/profile.js'
import { skillGroups } from '../data/skills.js'

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-y border-mist">
      <div className="mx-auto flex max-w-290 flex-col gap-6 px-5 pt-18 pb-14 lg:flex-row lg:gap-12 lg:px-10">
        <h2 id="about-title" className="font-heading text-[34px] leading-tight font-extrabold tracking-tight lg:flex-1">
          About me
        </h2>

        <div className="min-w-0 lg:flex-[3]">
          <p className="mb-8 max-w-[62ch] text-[17px] leading-relaxed md:text-[19px]">{profile.about}</p>

          <dl>
            {skillGroups.map((group) => (
              <div key={group.title} className="flex flex-wrap gap-x-8 gap-y-2 border-t border-mist py-4.5">
                <dt className="flex-[1_1_220px] font-semibold">{group.title}</dt>
                <dd className="flex-[2_1_260px] leading-relaxed text-slate">{group.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
