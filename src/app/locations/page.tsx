import type { Metadata } from "next"
import { RESTAURANTS } from "@/site"

export const metadata: Metadata = { title: "Locations" }

export default function Locations() {
  return (
    <div className="px-6 py-10">
      <div className="font-serif text-4xl">Locations</div>
      <div className="mt-8 space-y-10">
        {RESTAURANTS.map((r) => (
          <div key={r.slug} className="grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="font-serif text-2xl">{r.name}</h3>
              <p className="text-ash">{r.area}, Chicago</p>
              <p className="mt-2"><a href={`tel:${r.phone.replace(/\D/g, "")}`}>{r.phone}</a></p>
              <div className="mt-4 grid grid-cols-2 gap-y-1 text-sm">
                {r.hours.map(([d, h]) => [<div key={d}>{d}</div>, <div key={d + h} className="text-ash">{h}</div>])}
              </div>
            </div>
            <iframe src={`https://www.openstreetmap.org/export/embed.html?bbox=${r.bbox}&layer=mapnik`} className="h-56 w-full border-0" loading="lazy" />
          </div>
        ))}
      </div>
    </div>
  )
}
