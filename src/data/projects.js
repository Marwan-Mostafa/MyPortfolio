import brainwave from '../assets/projects/brainwave.webp'
import estatein from '../assets/projects/estatein.webp'
import furniro from '../assets/projects/furniro.webp'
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
      en: 'A furniture store built from a Figma design, with reusable components and a modular JavaScript structure.',
      ar: 'متجر أثاث مبني من تصميم Figma، بمكوّنات قابلة لإعادة الاستخدام وبنية JavaScript مقسّمة إلى وحدات.',
    },
    stack: ['HTML5', 'Tailwind CSS', 'JavaScript'],
    image: furniro,
    demoUrl: 'https://marwan-mostafa.github.io/pages/home/home.html',
    codeUrl: 'https://github.com/Marwan-Mostafa/marwan-mostafa.github.io',
    figmaUrl:
      'https://www.figma.com/design/teKWBHEEZ5dyHaCTEnXBuG/eCommerce-Website-%7C-Web-Page-Design-%7C-UI-KIT-%7C-Interior-Landing-Page--Community-?node-id=0-1&t=kwlKS2M3TABi8yIM-0',
  },
  {
    id: 'brainwave',
    name: 'Brainwave',
    description: { en: 'A responsive landing page for a business consultancy product.', ar: 'صفحة هبوط متجاوبة لمنتج استشارات أعمال.' },
    stack: ['HTML', 'Tailwind CSS'],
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
