import { profile } from '../../data/profile.js'

export default function Footer() {
  return (
    <footer className="border-t border-white/15 bg-ink text-mist">
      <div className="mx-auto flex max-w-290 flex-wrap items-center justify-between gap-2 px-5 py-4 text-sm lg:px-10">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <a href="#top" className="inline-flex min-h-11 items-center text-white underline underline-offset-4 focus-visible:outline-white">
          Back to top
        </a>
      </div>
    </footer>
  )
}
