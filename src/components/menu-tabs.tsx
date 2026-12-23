"use client"
import { useEffect, useRef, useState } from "react"
import { MENU, RESTAURANTS } from "@/site"

/** Real tabs: role=tablist, arrow-key navigation, names and selected state exposed. They were clickable divs. */
export function MenuTabs() {
  const [tab, setTab] = useState<string>("kettle")
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  useEffect(() => {
    const h = window.location.hash.slice(1)
    if (RESTAURANTS.some((r) => r.slug === h)) setTab(h)
  }, [])
  const idx = RESTAURANTS.findIndex((r) => r.slug === tab)
  const move = (d: number) => {
    const n = (idx + d + RESTAURANTS.length) % RESTAURANTS.length
    setTab(RESTAURANTS[n].slug)
    refs.current[n]?.focus()
  }
  const current = RESTAURANTS[idx]
  return (
    <div>
      <div role="tablist" aria-label="Restaurant" className="flex flex-wrap gap-2">
        {RESTAURANTS.map((r, i) => (
          <button key={r.slug} ref={(el) => { refs.current[i] = el }} role="tab" id={`tab-${r.slug}`} aria-selected={tab === r.slug} aria-controls="menu-panel" tabIndex={tab === r.slug ? 0 : -1}
            onClick={() => setTab(r.slug)}
            onKeyDown={(e) => { if (e.key === "ArrowRight") move(1); if (e.key === "ArrowLeft") move(-1) }}
            className={`min-h-11 rounded px-4 text-sm ${tab === r.slug ? "bg-bark text-white" : "border border-ash bg-white text-bark"}`}>{r.name}</button>
        ))}
      </div>
      <div role="tabpanel" id="menu-panel" aria-labelledby={`tab-${current.slug}`} tabIndex={0} className="mt-6 space-y-8">
        {MENU[tab].map((s) => (
          <section key={s.section} aria-labelledby={`s-${tab}-${s.section}`}>
            <h2 id={`s-${tab}-${s.section}`} className="font-serif text-2xl">{s.section}</h2>
            <ul>
              {s.items.map((it) => (
                <li key={it.name} className="flex justify-between gap-4 border-b border-ash/30 py-3">
                  <div>
                    <p className="flex flex-wrap items-center gap-2">
                      {it.name}
                      {it.veg && <span className="rounded border border-green-800 px-1.5 text-xs text-green-900">V<span className="sr-only">egetarian</span></span>}
                      {it.gf && <span className="rounded border border-amber-800 px-1.5 text-xs text-amber-900">GF<span className="sr-only"> (gluten-free)</span></span>}
                    </p>
                    <p className="text-sm text-ash">{it.desc}</p>
                  </div>
                  <p>{it.price}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
