import CourseItem from '../components/cards/CourseItem.jsx'
import FeaturedCertificate from '../components/cards/FeaturedCertificate.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import { courses, featuredCertificate } from '../data/certificates.js'
import { useLanguage } from '../i18n/language.js'

export default function Certificates() {
  const { t } = useLanguage()

  return (
    <section id="certificates" aria-labelledby="certificates-title">
      <div className="container-page flex flex-col gap-11 py-16 lg:gap-18 lg:py-30">
        <SectionHeading id="certificates-title" title={t.certificates.title} description={t.certificates.description} />

        <div className="grid items-start gap-14 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
          <FeaturedCertificate certificate={featuredCertificate} />

          <div className="min-w-0">
            <h3 className="mb-4.5 font-heading text-2xl leading-tight font-bold tracking-[-0.02em] lg:text-[26px]">{t.certificates.courses}</h3>
            <ul>
              {courses.map((course, index) => (
                <CourseItem key={course.id} course={course} index={index} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
