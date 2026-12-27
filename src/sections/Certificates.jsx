import CertificateCard from '../components/cards/CertificateCard.jsx'
import FeaturedCertificate from '../components/cards/FeaturedCertificate.jsx'
import Pagination from '../components/ui/Pagination.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import { courses, featuredCertificate } from '../data/certificates.js'
import useMediaQuery from '../hooks/useMediaQuery.js'
import usePagination from '../hooks/usePagination.js'

export default function Certificates() {
  const isWide = useMediaQuery('(min-width: 768px)')
  const { page, pageCount, pageItems, setPage } = usePagination(courses, isWide ? 3 : 2)

  return (
    <section id="certificates" aria-labelledby="certificates-title" className="bg-white">
      <div className="mx-auto flex max-w-290 flex-col gap-8 px-5 py-18 lg:px-10">
        <SectionHeading id="certificates-title" title="Certificates" description="Formal training and courses, with links to check them." />

        <FeaturedCertificate certificate={featuredCertificate} />

        <h3 className="mt-2 font-heading text-xl font-bold">Courses</h3>
        <div key={page} className="grid gap-3 motion-safe:animate-slide-in md:grid-cols-3 md:gap-6">
          {pageItems.map((course) => (
            <CertificateCard key={course.id} certificate={course} />
          ))}
        </div>

        <Pagination page={page} pageCount={pageCount} onChange={setPage} label="course" />
      </div>
    </section>
  )
}
