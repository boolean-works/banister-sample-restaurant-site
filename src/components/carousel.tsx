"use client"
import { useEffect, useState } from "react"

const SLIDES = [
  { title: "Wood-fired, West Loop", sub: "Kettle & Crane", img: "/img/kettle.svg" },
  { title: "Fresh bread, all day", sub: "Lantern & Loaf, Andersonville", img: "/img/lantern.svg" },
  { title: "Oysters on the lake", sub: "Pierline, Streeterville", img: "/img/pier.svg" },
]

export function Carousel() {
  const [i, setI] = useState(0)
  useEffect(() => { const t = setInterval(() => setI((x) => (x + 1) % SLIDES.length), 4000); return () => clearInterval(t) }, [])
  const s = SLIDES[i]
  return (
    <div className="relative h-80 overflow-hidden">
      <img src="/img/hero.svg" className="absolute inset-0 h-full w-full object-cover" />
      <div className="relative flex h-full items-center gap-10 px-10">
        <img src={s.img} className="h-56 rounded" />
        <div>
          <div className="font-serif text-5xl text-white">{s.title}</div>
          <div className="mt-2 text-lg text-ash">{s.sub}</div>
        </div>
      </div>
      <div className="absolute bottom-3 right-4 flex gap-1">
        {SLIDES.map((_, k) => <span key={k} onClick={() => setI(k)} className={`block h-2.5 w-2.5 cursor-pointer rounded-full ${k === i ? "bg-bark" : "bg-ash"}`} />)}
      </div>
    </div>
  )
}
