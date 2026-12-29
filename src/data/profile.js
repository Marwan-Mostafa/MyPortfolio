import portrait from '../assets/profile/portrait.webp'

export const profile = {
  name: 'Marwan Mostafa',
  role: { en: 'Frontend developer', ar: 'مطوّر واجهات أمامية' },
  intro: {
    en: 'I turn Figma designs into responsive pages, in English and Arabic, with code that stays easy to change.',
    ar: 'أحوّل تصميمات Figma إلى صفحات متجاوبة بالعربية والإنجليزية، بشيفرة يسهل تطويرها.',
  },
  aboutLead: {
    en: 'I care about how an interface behaves as much as how it looks.',
    ar: 'أهتم بطريقة عمل الواجهة بقدر اهتمامي بشكلها.',
  },
  about: {
    en: 'Clear structure, reusable components, and attention to performance and accessibility. I completed the ALX Africa software engineering programme, and kept my focus on front-end development throughout.',
    ar: 'بنية واضحة، ومكوّنات قابلة لإعادة الاستخدام، وعناية بالأداء وسهولة الوصول. أتممت برنامج هندسة البرمجيات من ALX Africa، وكان تركيزي طواله على تطوير الواجهات الأمامية.',
  },
  portrait,
  email: 'marwan.mf.tech@gmail.com',
  // The form ID from formspree.io (the part after /f/). While null, the form opens an email app.
  formspreeId: null,
  // The file is in /public. BASE_URL keeps the path right if the site is hosted in a sub-folder.
  cvUrl: `${import.meta.env.BASE_URL}Marwan-Mostafa-CV.pdf`,
}

// Shown in the footer and in the search, in this order. `id` picks the icon in ProfileLinks.jsx.
export const profileLinks = [
  { id: 'github', name: 'GitHub', url: 'https://github.com/Marwan-Mostafa' },
  { id: 'linkedin', name: 'LinkedIn', url: 'https://www.linkedin.com/in/marwanmostafa1/' },
  { id: 'instagram', name: 'Instagram', url: 'https://www.instagram.com/marwan_x_mostafa/' },
  { id: 'facebook', name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=100009738195402' },
  { id: 'tiktok', name: 'TikTok', url: 'https://www.tiktok.com/@marwan_x_mostafa' },
]

export const githubUrl = profileLinks[0].url
