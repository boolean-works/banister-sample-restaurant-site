import Link from "next/link"
import { GROUP } from "@/site"

export function Header() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3 px-6 py-3">
      <Link href="/" className="flex min-h-11 items-center"><img src="/img/logo.svg" width={220} height={40} alt={`${GROUP} home`} /></Link>
      <nav aria-label="Main">
        <ul className="flex flex-wrap items-center gap-1 text-sm">
          <li><Link href="/menus" className="flex min-h-11 items-center px-3">Menus</Link></li>
          <li><Link href="/locations" className="flex min-h-11 items-center px-3">Locations</Link></li>
          <li><Link href="/about" className="flex min-h-11 items-center px-3">About</Link></li>
          <li><Link href="/reservations" className="ml-1 flex min-h-11 items-center rounded bg-ember px-4 text-white">Reserve a table</Link></li>
          <li>
            <a href="https://instagram.com/" aria-label="Instagram" className="flex h-11 w-11 items-center justify-center">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="mt-16 border-t border-ash/40 px-6 py-8 text-sm text-ash">
      <p>{GROUP} · 3 restaurants in Chicago · <a href="mailto:hello@example.com">hello@example.com</a></p>
      <p className="mt-1">Business details shown are sample content. {GROUP} is fictional. Banister is a Boolean Works product · <a href="https://booleanworks.com">booleanworks.com</a></p>
    </footer>
  )
}
