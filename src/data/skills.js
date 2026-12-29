// An item is one string for both languages, or { en, ar }. `icon` is a key of the icons in About.jsx.
export const skillGroups = [
  { icon: 'layout', title: { en: 'Markup and styling', ar: 'البنية والتنسيق' }, items: ['HTML5', 'CSS3', 'Tailwind CSS'] },
  { icon: 'braces', title: { en: 'JavaScript', ar: 'JavaScript' }, items: ['ES6+', 'DOM', 'REST APIs'] },
  { icon: 'react', title: { en: 'React', ar: 'React' }, items: ['React', 'React Router', 'i18next'] },
  { icon: 'server', title: { en: 'Back end', ar: 'الواجهة الخلفية' }, items: ['Python', { en: 'ALX back-end specialisation', ar: 'تخصص الواجهة الخلفية من ALX' }] },
  { icon: 'check', title: { en: 'Testing', ar: 'الاختبارات' }, items: ['Vitest', 'Playwright'] },
  { icon: 'branch', title: { en: 'Tools and workflow', ar: 'الأدوات وسير العمل' }, items: ['Git', 'GitHub', 'Vite', 'Vercel', { en: 'Figma to code', ar: 'من Figma إلى الشيفرة' }] },
]
