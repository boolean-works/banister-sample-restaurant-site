"use client"
import { useState } from "react"

const SLIDES = [
  { title: "Wood-fired, West Loop", sub: "Kettle & Crane", img: "/img/kettle.svg", alt: "Illustration of a plate of braised meat and carrots" },
  { title: "Fresh bread, all day", sub: "Lantern & Loaf, Andersonville", img: "/img/lantern.svg", alt: "Illustration of a plate of eggs and bread" },
  { title: "Oysters on the lake", sub: "Pierline, Streeterville", img: "/img/pier.svg", alt: "Illustration of a plate of fish" },
]

/** No autoplay (it moved every 4 s with no pause). Real buttons with names; the slide change is announced. */
export function Carousel() {
  const [i, setI] = useState(0)
  const s = SLIDES[i]
  const go = (d: number) => setI((x) => (x + d + SLIDES.length) % SLIDES.length)
  return (
    <section aria-roledescription="carousel" aria-label="Our restaurants" className="relative overflow-hidden">
      <img src="/img/hero.svg" alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="relative flex min-h-80 flex-wrap items-center gap-8 px-6 py-8 sm:px-10" aria-live="polite">
        <img src={s.img} alt={s.alt} className="h-48 rounded sm:h-56" />
        <div>
          <p className="font-serif text-4xl text-bark sm:text-5xl">{s.title}</p>
          <p className="mt-2 text-lg text-ash">{s.sub} <span className="sr-only">(slide {i + 1} of {SLIDES.length})</span></p>
        </div>
      </div>
      <div className="relative flex items-center justify-end gap-2 px-4 pb-3">
        <button type="button" onClick={() => go(-1)} className="min-h-11 rounded bg-white px-4 text-sm">Previous</button>
        {SLIDES.map((sl, k) => (
          <button key={k} type="button" onClick={() => setI(k)} aria-label={`Show ${sl.sub}`} aria-current={k === i ? "true" : undefined}
            className="flex h-11 w-11 items-center justify-center"><span aria-hidden="true" className={`block h-3 w-3 rounded-full border-2 border-bark ${k === i ? "bg-bark" : "bg-white"}`} /></button>
        ))}
        <button type="button" onClick={() => go(1)} className="min-h-11 rounded bg-white px-4 text-sm">Next</button>
      </div>
    </section>
  )
}
