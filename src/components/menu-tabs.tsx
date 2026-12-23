"use client"
import { useState } from "react"
import { MENU, RESTAURANTS } from "@/site"

export function MenuTabs() {
  const [tab, setTab] = useState<string>("kettle")
  return (
    <div>
      <div className="flex gap-2">
        {RESTAURANTS.map((r) => (
          <div key={r.slug} onClick={() => setTab(r.slug)} className={`cursor-pointer px-4 py-2 text-sm ${tab === r.slug ? "bg-bark text-white" : "bg-white text-ash"}`}>{r.name}</div>
        ))}
      </div>
      <div className="mt-6 space-y-8">
        {MENU[tab].map((s) => (
          <div key={s.section}>
            <h4 className="font-serif text-2xl">{s.section}</h4>
            {s.items.map((it) => (
              <div key={it.name} className="flex justify-between border-b border-ash/30 py-3">
                <div>
                  <div className="flex items-center gap-2">
                    {it.name}
                    {it.veg && <span className="inline-block h-2.5 w-2.5 rounded-full bg-green-600" />}
                    {it.gf && <span className="inline-block h-2.5 w-2.5 rounded-full bg-amber-500" />}
                  </div>
                  <div className="text-sm text-ash">{it.desc}</div>
                </div>
                <div>{it.price}</div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
