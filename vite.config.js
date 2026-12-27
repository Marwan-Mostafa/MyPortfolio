import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// The public address of the site, ending without a slash, for example 'https://example.com'.
// Link previews need it: while it is empty, no canonical link or preview image is added.
const SITE_URL = 'https://marwan-mostafa.github.io/MyPortfolio'

function linkPreview() {
  return {
    name: 'link-preview',
    transformIndexHtml() {
      if (!SITE_URL) return []
      const meta = (attrs) => ({ tag: 'meta', attrs, injectTo: 'head' })
      return [
        { tag: 'link', attrs: { rel: 'canonical', href: `${SITE_URL}/` }, injectTo: 'head' },
        meta({ property: 'og:url', content: `${SITE_URL}/` }),
        meta({ property: 'og:image', content: `${SITE_URL}/social-preview.jpg` }),
        meta({ name: 'twitter:card', content: 'summary_large_image' }),
      ]
    },
  }
}

export default defineConfig({
  // GitHub Pages serves this repository from a sub-folder. Use '/' on your own domain.
  base: '/MyPortfolio/',
  plugins: [react(), tailwindcss(), linkPreview()],
})
