import brainwave from '../assets/projects/brainwave.webp'
import estatein from '../assets/projects/estatein.webp'
import furniro from '../assets/projects/furniro.webp'
import positivus from '../assets/projects/positivus.webp'
import professionalPage from '../assets/projects/professional-page.webp'

// The first project is the featured one. `image` and `figmaUrl` are optional.
export const projects = [
  {
    id: 'estatein',
    name: 'Estatein',
    description: {
      en: 'A bilingual real estate website with full right-to-left support, property search and filters you can share as a link, and validated forms. Uses mock data. Based on a Figma community design by Produce UI.',
      ar: 'موقع عقارات بالعربية والإنجليزية يدعم الكتابة من اليمين إلى اليسار بالكامل، مع بحث وتصفية للعقارات يمكن مشاركة نتائجهما برابط، ونماذج تتحقق من المدخلات. البيانات تجريبية، والتصميم من مجتمع Figma لفريق Produce UI.',
    },
    stack: ['React', 'JavaScript', 'Tailwind CSS', 'React Router', 'i18next', 'Vite'],
    image: estatein,
    demoUrl: 'https://estatein-alpha.vercel.app',
    codeUrl: 'https://github.com/Marwan-Mostafa/estatein',
    figmaUrl: 'https://www.figma.com/community/file/1314076616839640516',
  },
  {
    id: 'furniro',
    name: 'Furniro',
    description: {
      en: 'A complete furniture store front end in English and Arabic, with a dark theme, quick search, shareable filters, wishlist, comparison, cart and checkout. A demo with no server or payments, built from a Figma design.',
      ar: 'واجهة متجر أثاث كاملة بالعربية والإنجليزية، بوضع داكن وبحث سريع وتصفية يمكن مشاركة نتائجها برابط، مع مفضلة ومقارنة وسلة وإتمام للطلب. متجر تجريبي بلا خادم أو مدفوعات، مبني من تصميم Figma.',
    },
    stack: ['HTML5', 'Tailwind CSS', 'JavaScript'],
    image: furniro,
    demoUrl: 'https://marwan-mostafa.github.io/',
    codeUrl: 'https://github.com/Marwan-Mostafa/marwan-mostafa.github.io',
    figmaUrl:
      'https://www.figma.com/design/teKWBHEEZ5dyHaCTEnXBuG/eCommerce-Website-%7C-Web-Page-Design-%7C-UI-KIT-%7C-Interior-Landing-Page--Community-?node-id=0-1&t=kwlKS2M3TABi8yIM-0',
  },
  {
    id: 'positivus',
    name: 'Positivus',
    description: {
      en: 'A landing page for a digital marketing agency, built from a Figma design, with a process accordion, a testimonials slider and a validated contact form. The forms are a demo.',
      ar: 'صفحة هبوط لوكالة تسويق رقمي مبنية من تصميم Figma، بقائمة خطوات قابلة للطي وشريط لآراء العملاء ونموذج تواصل يتحقق من المدخلات. النماذج تجريبية.',
    },
    stack: ['HTML5', 'Tailwind CSS', 'JavaScript'],
    image: positivus,
    demoUrl: 'https://marwan-mostafa.github.io/positivus-Landing-page/',
    codeUrl: 'https://github.com/Marwan-Mostafa/positivus-Landing-page',
    figmaUrl: 'https://www.figma.com/design/gslgzouMn1IqN6poVrxrET/Positivus-Landing-Page-Design--Community-',
  },
  {
    id: 'brainwave',
    name: 'Brainwave',
    description: {
      en: 'A landing page for a design, web and content agency, with a validated project form that opens with the chosen service selected. The form is a demo.',
      ar: 'صفحة هبوط لوكالة تصميم ومواقع ومحتوى، بنموذج مشروع يتحقق من المدخلات ويُفتح والخدمة المختارة محددة مسبقًا. النموذج تجريبي.',
    },
    stack: ['HTML5', 'Tailwind CSS', 'JavaScript'],
    image: brainwave,
    demoUrl: 'https://marwan-mostafa.github.io/Brainwave-website/',
    codeUrl: 'https://github.com/Marwan-Mostafa/Brainwave-website',
    figmaUrl: null,
  },
  {
    id: 'professional-page',
    name: 'Professional Page',
    description: { en: 'An Arabic-first landing page for a digital solutions startup.', ar: 'صفحة هبوط عربية أولًا لشركة ناشئة للحلول الرقمية.' },
    stack: ['HTML', 'Tailwind CSS'],
    image: professionalPage,
    demoUrl: 'https://marwan-mostafa.github.io/professional-landing-page/',
    codeUrl: 'https://github.com/Marwan-Mostafa/professional-landing-page',
    figmaUrl: null,
  },
]
