import portrait from '../assets/profile/portrait.webp'

export const profile = {
  name: 'Marwan Mostafa',
  role: { en: 'Frontend developer', ar: 'مطوّر واجهات أمامية' },
  intro: {
    en: 'Bridging the gap between design and development by translating Figma designs into pixel-precise, responsive interfaces, powered by modern frontend technologies and well-structured, maintainable code.',
    ar: 'أربط بين التصميم والتطوير بتحويل تصميمات Figma إلى واجهات متجاوبة دقيقة إلى أدق التفاصيل، باستخدام تقنيات الواجهات الحديثة وشيفرة منظمة يسهل تطويرها.',
  },
  about: {
    en: 'I care about how an interface behaves as much as how it looks: clear structure, reusable components, and attention to performance and accessibility. I completed the ALX Africa software engineering programme with a back-end specialisation.',
    ar: 'أهتم بطريقة عمل الواجهة بقدر اهتمامي بشكلها: بنية واضحة، ومكوّنات قابلة لإعادة الاستخدام، وعناية بالأداء وسهولة الوصول. أتممت برنامج هندسة البرمجيات من ALX Africa بتخصص في الواجهة الخلفية.',
  },
  portrait,
  email: 'marwan.mf.tech@gmail.com',
  github: 'https://github.com/Marwan-Mostafa',
  linkedin: 'https://linkedin.com/in/marwanmostafa1/',
  // The form ID from formspree.io (the part after /f/). While null, the form opens an email app.
  formspreeId: null,
  // The file is in /public. BASE_URL keeps the path right if the site is hosted in a sub-folder.
  cvUrl: `${import.meta.env.BASE_URL}Marwan-Mostafa-CV.pdf`,
}
