import { useLanguage } from '../../i18n/language.js'

const hour = new Date().getHours()
const partOfDay = hour >= 5 && hour < 12 ? 'morning' : hour >= 12 && hour < 17 ? 'afternoon' : 'evening'

// Words, not letters: Arabic letters join, so they cannot be animated one by one.
function Words({ text, from = 0 }) {
  return text.split(' ').map((word, index) => (
    <span key={index} className="welcome-word inline-block whitespace-pre" style={{ '--i': from + index }}>
      {`${word} `}
    </span>
  ))
}

// Marwan's cursor comes in, as in a shared design file, and writes a welcome.
// Hidden from screen readers: the same introduction is the text of the hero.
export default function Welcome() {
  const { t } = useLanguage()
  const greeting = t.hero.greeting[partOfDay]

  return (
    <div aria-hidden="true" className="welcome pointer-events-none absolute inset-x-[3%] bottom-[4%] sm:inset-x-[7%] sm:bottom-[7%] lg:inset-x-[11%]">
      <svg viewBox="0 0 24 24" className="welcome-cursor absolute -top-6 -start-5 size-8 rtl:-scale-x-100">
        <path d="M3 2.5 21 10l-7.6 2.7L10.300 20.500Z" className="fill-brand stroke-white" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
      <div className="welcome-bubble rounded-2xl rounded-ss-none border-2 border-white bg-brand px-4 py-3 text-white sm:px-5 sm:py-4 shadow-2xl lg:px-6 lg:py-5">
        <p className="font-heading text-[17px] leading-tight font-bold tracking-[-0.02em] sm:text-xl lg:text-[26px] rtl:leading-snug">
          <Words text={greeting} />
        </p>
        <p className="mt-1 text-[15px] leading-snug sm:mt-1.5 sm:text-base lg:text-lg rtl:leading-relaxed">
          <Words text={t.hero.welcome} from={greeting.split(' ').length} />
        </p>
      </div>
    </div>
  )
}
