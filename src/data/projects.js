import brainwave from '../assets/projects/brainwave.webp'
import calculator from '../assets/projects/calculator.webp'
import clipboard from '../assets/projects/clipboard.webp'
import digitalbank from '../assets/projects/digitalbank.webp'
import estatein from '../assets/projects/estatein.webp'
import uifry from '../assets/projects/finance.webp'
import furniro from '../assets/projects/furniro.webp'
import minimalShopping from '../assets/projects/minimal-shopping.webp'
import positivus from '../assets/projects/positivus.webp'
import pricing from '../assets/projects/pricing.webp'
import professionalPage from '../assets/projects/professional-page.webp'
import recipe from '../assets/projects/recipe.webp'
import testimonials from '../assets/projects/testimonials.webp'
import todo from '../assets/projects/todo.webp'

// How many projects, from the top of the list, are shown in full. The others appear after "Show more".
export const FEATURED_COUNT = 3

// To feature a project, move it to the top; it then needs a `description` and a `stack`.
// `figmaUrl` is optional.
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
    id: 'minimal-shopping',
    name: 'Minimal Shopping',
    description: {
      en: 'A storefront with search, filters, favourites, a cart and a demo checkout. Plain JavaScript, no framework.',
      ar: 'متجر فيه بحث وتصفية ومفضلة وسلة وإتمام طلب تجريبي، بلغة JavaScript دون أي إطار عمل.',
    },
    stack: ['HTML5', 'Tailwind CSS', 'JavaScript'],
    image: minimalShopping,
    demoUrl: 'https://marwan-mostafa.github.io/minimal_shopping/',
    codeUrl: 'https://github.com/Marwan-Mostafa/minimal_shopping',
    figmaUrl: null,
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
    id: 'uifry',
    name: 'Uifry',
    description: {
      en: 'A landing page for a finance app, with phones drawn in CSS so they stay sharp at any size.',
      ar: 'صفحة هبوط لتطبيق مالي، بهواتف مرسومة بلغة CSS تبقى حادة بأي مقاس.',
    },
    stack: ['HTML5', 'Tailwind CSS', 'JavaScript'],
    image: uifry,
    demoUrl: 'https://marwan-mostafa.github.io/App-landing-page-finance/',
    codeUrl: 'https://github.com/Marwan-Mostafa/App-landing-page-finance',
    figmaUrl: null,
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
  {
    id: 'digitalbank',
    name: 'Digitalbank',
    description: {
      en: 'A landing page for a digital bank, matched to the phone and desktop designs of a Frontend Mentor challenge, with a phone menu and a validated invite form. The form is a demo.',
      ar: 'صفحة هبوط لبنك رقمي مطابقة لتصميمي الهاتف والحاسوب في تحدي Frontend Mentor، بقائمة للهاتف ونموذج طلب دعوة يتحقق من المدخلات. النموذج تجريبي.',
    },
    stack: ['HTML5', 'Tailwind CSS', 'JavaScript'],
    image: digitalbank,
    demoUrl: 'https://marwan-mostafa.github.io/digitalbank-landing-page-master/',
    codeUrl: 'https://github.com/Marwan-Mostafa/digitalbank-landing-page-master',
    figmaUrl: null,
  },
  { id: 'todo', name: 'To-do list', image: todo, demoUrl: 'https://marwan-mostafa.github.io/todo-list-app-vanilla-js/', codeUrl: 'https://github.com/Marwan-Mostafa/todo-list-app-vanilla-js' },
  { id: 'calculator', name: 'Calculator', image: calculator, demoUrl: 'https://marwan-mostafa.github.io/iOS_calculator/', codeUrl: 'https://github.com/Marwan-Mostafa/iOS_calculator' },
  { id: 'pricing', name: 'Pricing cards', image: pricing, demoUrl: 'https://marwan-mostafa.github.io/responsive-pricing-grid/', codeUrl: 'https://github.com/Marwan-Mostafa/responsive-pricing-grid' },
  { id: 'testimonials', name: 'Testimonials grid', image: testimonials, demoUrl: 'https://marwan-mostafa.github.io/testimonials-grid-section-main/', codeUrl: 'https://github.com/Marwan-Mostafa/testimonials-grid-section-main' },
  { id: 'clipboard', name: 'Clipboard page', image: clipboard, demoUrl: 'https://marwan-mostafa.github.io/landing-page/', codeUrl: 'https://github.com/Marwan-Mostafa/landing-page' },
  { id: 'recipe', name: 'Recipe page', image: recipe, demoUrl: 'https://marwan-mostafa.github.io/Recipe-page/', codeUrl: 'https://github.com/Marwan-Mostafa/Recipe-page' },
]
