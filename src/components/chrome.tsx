import Link from "next/link"
import { GROUP } from "@/site"

export function Header() {
  return (
    <div className="flex items-center justify-between px-6 py-4">
      <Link href="/"><img src="/img/logo.svg" width={220} height={40} /></Link>
      <div className="flex items-center gap-6 text-sm">
        <Link href="/menus">Menus</Link>
        <Link href="/locations">Locations</Link>
        <Link href="/about">About</Link>
        <Link href="/reservations" className="rounded bg-ember px-3 py-1.5 text-white">Reserve</Link>
        <a href="https://instagram.com/" className="text-xs"><svg width="14" height="14" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" /></svg></a>
      </div>
    </div>
  )
}

export function Footer() {
  return (
    <div className="mt-16 border-t border-ash/40 px-6 py-8 text-xs text-ash">
      <p>{GROUP} · 3 restaurants in Chicago · hello@example.com</p>
      <p className="mt-1">Business details shown are sample content. {GROUP} is fictional. Banister is a Boolean Works product · <a href="https://booleanworks.com">booleanworks.com</a></p>
    </div>
  )
}
