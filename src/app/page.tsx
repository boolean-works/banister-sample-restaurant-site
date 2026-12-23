import Link from "next/link"
import { Carousel } from "@/components/carousel"
import { GROUP, RESTAURANTS } from "@/site"

export default function Home() {
  return (
    <div>
      <Carousel />
      <div className="px-6 py-10">
        <div className="font-serif text-4xl">Three neighborhood restaurants, one kitchen family</div>
        <p className="mt-3 max-w-2xl text-ash">{GROUP} runs three restaurants across Chicago. Book a table, see the menus, or plan a private dinner.</p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {RESTAURANTS.map((r) => (
            <div key={r.slug} className="rounded bg-white p-4">
              <img src={r.img} className="rounded" />
              <h4 className="mt-3 font-serif text-xl">{r.name}</h4>
              <p className="text-sm text-ash">{r.area} · {r.cuisine}</p>
              <Link href="/menus" className="mt-2 inline-block text-sm text-ember">Read more</Link>
            </div>
          ))}
        </div>
        <div className="mt-12 rounded bg-white p-6">
          <div className="font-serif text-2xl">Get our seasonal menus by email</div>
          <div className="mt-3 flex gap-2">
            <input type="email" placeholder="Your email" className="w-64 border border-ash/40 px-3 py-2" />
            <div className="cursor-pointer bg-bark px-4 py-2 text-white">Sign up</div>
          </div>
        </div>
      </div>
    </div>
  )
}
