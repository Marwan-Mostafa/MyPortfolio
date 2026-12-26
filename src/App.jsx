import ComponentPreview from './pages/ComponentPreview.jsx'
import TokenPreview from './pages/TokenPreview.jsx'

// Temporary page for checking tokens and components. Stage 4 replaces it with the real page.
export default function App() {
  return (
    <main id="top">
      <TokenPreview />
      <ComponentPreview />
    </main>
  )
}
