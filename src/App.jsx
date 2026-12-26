import ComponentPreview from './pages/ComponentPreview.jsx'
import DataPreview from './pages/DataPreview.jsx'
import TokenPreview from './pages/TokenPreview.jsx'

// Temporary page for checking tokens, components and content. Stage 4 replaces it with the real page.
export default function App() {
  return (
    <main id="top">
      <TokenPreview />
      <ComponentPreview />
      <DataPreview />
    </main>
  )
}
