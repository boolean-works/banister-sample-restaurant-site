import Link from "next/link"
import { Carousel } from "@/components/carousel"
import { Newsletter } from "@/components/newsletter"
import { GROUP, RESTAURANTS } from "@/site"

export default function Home() {
  return (
    <div>
      <Carousel />
      <div className="px-6 py-10">
        <h1 className="font-serif text-4xl">Three neighborhood restaurants, one kitchen family</h1>
        <p className="mt-3 max-w-2xl text-ash">{GROUP} runs three restaurants across Chicago. Book a table, see the menus, or plan a private dinner.</p>
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {RESTAURANTS.map((r) => (
            <li key={r.slug} className="rounded bg-white p-4">
              <img src={r.img} alt="" className="rounded" />
              <h2 className="mt-3 font-serif text-xl">{r.name}</h2>
              <p className="text-sm text-ash">{r.area} · {r.cuisine}</p>
              <Link href={`/menus#${r.slug}`} className="mt-2 inline-flex min-h-11 items-center text-sm text-ember">See the {r.name} menu</Link>
            </li>
          ))}
        </ul>
        <Newsletter />
      </div>
    </div>
  )
}
