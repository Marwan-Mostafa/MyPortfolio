import CertificateCard from '../components/cards/CertificateCard.jsx'
import FeaturedCertificate from '../components/cards/FeaturedCertificate.jsx'
import Pagination from '../components/ui/Pagination.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import Slides from '../components/ui/Slides.jsx'
import { courses, featuredCertificate } from '../data/certificates.js'
import useMediaQuery from '../hooks/useMediaQuery.js'
import usePagination from '../hooks/usePagination.js'
import { useLanguage } from '../i18n/language.js'

export default function Certificates() {
  const { t } = useLanguage()
  const isWide = useMediaQuery('(min-width: 1024px)')
  const perPage = isWide ? 3 : 2
  const { page, pageCount, setPage } = usePagination(courses, perPage)
  const pages = Array.from({ length: pageCount }, (_, index) => (
    <div className="grid h-full gap-3 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
      {courses.slice(index * perPage, (index + 1) * perPage).map((course) => (
        <CertificateCard key={course.id} certificate={course} />
      ))}
    </div>
  ))

  return (
    <section id="certificates" aria-labelledby="certificates-title" className="bg-surface">
      <div className="mx-auto flex max-w-290 flex-col gap-4 px-5 py-10 md:gap-6 md:py-14 lg:px-10">
        <SectionHeading id="certificates-title" title={t.certificates.title} description={t.certificates.description} />

        <FeaturedCertificate certificate={featuredCertificate} />

        <h3 className="font-heading text-xl font-bold">{t.certificates.courses}</h3>
        <Slides page={page} onChange={setPage} pages={pages} />

        <Pagination page={page} pageCount={pageCount} onChange={setPage} kind="course" />
      </div>
    </section>
  )
}
