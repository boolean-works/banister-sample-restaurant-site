"use client"
import { useState } from "react"
import { RESTAURANTS } from "@/site"

const TIMES = ["5:00", "5:30", "6:00", "6:30", "7:00", "7:30", "8:00", "8:30"]

export function ReservationForm() {
  const [time, setTime] = useState("")
  const [tried, setTried] = useState(false)
  const [done, setDone] = useState(false)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const bad = (v: string) => tried && !v
  return done ? (
    <div className="rounded bg-white p-6">Thanks! This is a sample site, so no booking was made.</div>
  ) : (
    <div className="max-w-xl space-y-4 rounded bg-white p-6">
      <select className="w-full border border-ash/40 px-3 py-2">
        {RESTAURANTS.map((r) => <option key={r.slug}>{r.name}</option>)}
      </select>
      <div className="flex gap-3">
        <input type="date" className="flex-1 border border-ash/40 px-3 py-2" />
        <input type="number" min={1} max={12} placeholder="Guests" className="w-28 border border-ash/40 px-3 py-2" />
      </div>
      <div>
        <div className="mb-2 text-sm text-ash">Time</div>
        <div className="flex flex-wrap gap-1">
          {TIMES.map((t) => <button key={t} type="button" onClick={() => setTime(t)} className={`h-5 px-1 text-[11px] ${time === t ? "bg-bark text-white" : "bg-cream"}`}>{t}</button>)}
        </div>
      </div>
      <input placeholder="Full name *" value={name} onChange={(e) => setName(e.target.value)} className={`w-full border px-3 py-2 ${bad(name) ? "border-red-500" : "border-ash/40"}`} tabIndex={2} />
      <input placeholder="Email *" value={email} onChange={(e) => setEmail(e.target.value)} className={`w-full border px-3 py-2 ${bad(email) ? "border-red-500" : "border-ash/40"}`} tabIndex={1} />
      <input placeholder="Phone" className="w-full border border-ash/40 px-3 py-2" />
      <textarea placeholder="Allergies or occasion" className="w-full border border-ash/40 px-3 py-2" />
      <div onClick={() => { setTried(true); if (name && email && time) setDone(true) }} className="inline-block cursor-pointer bg-ember px-5 py-2 text-white">Book table</div>
    </div>
  )
}
