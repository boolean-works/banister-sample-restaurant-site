import type { Metadata } from "next"
import { RESTAURANTS } from "@/site"

export const metadata: Metadata = { title: "Locations" }

export default function Locations() {
  return (
    <div className="px-6 py-10">
      <h1 className="font-serif text-4xl">Locations</h1>
      <div className="mt-8 space-y-10">
        {RESTAURANTS.map((r) => (
          <section key={r.slug} aria-labelledby={`loc-${r.slug}`} className="grid gap-6 md:grid-cols-2">
            <div>
              <h2 id={`loc-${r.slug}`} className="font-serif text-2xl">{r.name}</h2>
              <p className="text-ash">{r.area}, Chicago</p>
              <p className="mt-2"><a href={`tel:+1${r.phone.replace(/\D/g, "")}`} className="inline-flex min-h-11 items-center">Call {r.name}: {r.phone}</a></p>
              {/* Was a grid of divs; a table keeps day and hours together for screen readers. */}
              <table className="mt-4 text-sm">
                <caption className="sr-only">Opening hours, {r.name}</caption>
                <tbody>
                  {r.hours.map(([d, h]) => (
                    <tr key={d}><th scope="row" className="pr-6 text-left font-normal">{d}</th><td className="text-ash">{h}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <iframe title={`Map of ${r.name}'s area, ${r.area}`} src={`https://www.openstreetmap.org/export/embed.html?bbox=${r.bbox}&layer=mapnik`} className="h-56 w-full border-0" loading="lazy" />
          </section>
        ))}
      </div>
    </div>
  )
}
