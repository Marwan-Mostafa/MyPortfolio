import alx from '../assets/certificates/alx-software-engineering.webp'
import femCss from '../assets/certificates/fem-css.webp'
import femJavascript from '../assets/certificates/fem-javascript.webp'
import femWeb from '../assets/certificates/fem-web-development.webp'
import metaHtmlCss from '../assets/certificates/meta-html-css.webp'
import metaJavascript from '../assets/certificates/meta-javascript.webp'
import metaPython from '../assets/certificates/meta-python.webp'

// Titles and dates are copied from the certificate images.
export const featuredCertificate = {
  id: 'alx',
  title: { en: 'ALX Software Engineering Programme', ar: 'برنامج هندسة البرمجيات من ALX' },
  description: { en: 'A 12-month programme with a back-end specialisation. I kept my focus on front-end development throughout.', ar: 'برنامج مدته 12 شهرًا بتخصص في الواجهة الخلفية، وكان تركيزي طواله على تطوير الواجهات الأمامية.' },
  provider: 'ALX Africa',
  date: { en: 'November 2024', ar: 'نوفمبر 2024' },
  image: alx,
  url: 'https://intranet.alxswe.com/certificates/2JXBHm97C5',
  kind: 'verify',
}

// Use url: null when there is no link yet. kind 'verify' opens a certificate, 'course' only the course.
export const courses = [
  {
    id: 'meta-html-css',
    title: 'HTML and CSS in Depth',
    provider: 'Coursera',
    date: { en: 'August 2025', ar: 'أغسطس 2025' },
    image: metaHtmlCss,
    url: 'https://coursera.org/share/69bf1e17381133d9d328c72b0ce07985',
    kind: 'verify',
  },
  {
    id: 'meta-javascript',
    title: 'Programming with JavaScript',
    provider: 'Coursera',
    date: { en: 'September 2025', ar: 'سبتمبر 2025' },
    image: metaJavascript,
    url: 'https://coursera.org/share/523a8cc4f23b9dc050d6b8174f850872',
    kind: 'verify',
  },
  {
    id: 'meta-python',
    title: 'Programming in Python',
    provider: 'Coursera',
    date: { en: 'July 2024', ar: 'يوليو 2024' },
    image: metaPython,
    url: 'https://coursera.org/share/c0c537bd1179672f1e18ba1515c756d9',
    kind: 'verify',
  },
  {
    id: 'fem-web-development',
    title: 'Complete Intro to Web Development, v3',
    provider: 'Frontend Masters',
    date: { en: 'September 2025', ar: 'سبتمبر 2025' },
    image: femWeb,
    url: 'https://frontendmasters.com/courses/web-development-v3/',
    kind: 'course',
  },
  {
    id: 'fem-javascript',
    title: 'Getting Started with JavaScript, v2',
    provider: 'Frontend Masters',
    date: { en: 'September 2025', ar: 'سبتمبر 2025' },
    image: femJavascript,
    url: 'https://frontendmasters.com/courses/getting-started-javascript-v2/',
    kind: 'course',
  },
  {
    id: 'fem-css',
    title: 'Getting Started with CSS, v2',
    provider: 'Frontend Masters',
    date: { en: 'September 2025', ar: 'سبتمبر 2025' },
    image: femCss,
    url: null,
    kind: null,
  },
]
