"use client"
import { useRef, useState } from "react"
import { RESTAURANTS } from "@/site"

const TIMES = ["5:00", "5:30", "6:00", "6:30", "7:00", "7:30", "8:00", "8:30"]
type Field = "name" | "email" | "time"

/**
 * Fixed: visible labels, autocomplete, natural tab order (positive tabindex removed),
 * errors in text tied to the field and summarised in an alert, a real submit button,
 * time slots as a radio group with 44px targets.
 */
export function ReservationForm() {
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({})
  const [done, setDone] = useState(false)
  const summary = useRef<HTMLDivElement>(null)
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const next: Partial<Record<Field, string>> = {}
    if (!String(f.get("name") ?? "").trim()) next.name = "Enter your full name."
    const email = String(f.get("email") ?? "").trim()
    if (!email) next.email = "Enter your email address."
    else if (!/^\S+@\S+\.\S+$/.test(email)) next.email = "Enter an email address like name@example.com."
    if (!f.get("time")) next.time = "Choose a time."
    setErrors(next)
    if (Object.keys(next).length) { requestAnimationFrame(() => summary.current?.focus()); return }
    setDone(true)
  }
  const err = (k: Field) => errors[k] ? <p id={`${k}-err`} className="mt-1 text-sm text-red-800">Error: {errors[k]}</p> : null
  const inputCls = (k: Field) => `mt-1 min-h-11 w-full border px-3 ${errors[k] ? "border-2 border-red-800" : "border-ash"}`
  if (done) return <div role="status" className="rounded bg-white p-6">Thanks! This is a sample site, so no booking was made.</div>
  const keys = Object.keys(errors) as Field[]
  return (
    <form noValidate onSubmit={submit} className="max-w-xl space-y-4 rounded bg-white p-6">
      {keys.length > 0 && (
        <div ref={summary} tabIndex={-1} role="alert" className="border-2 border-red-800 p-3 text-sm">
          <p className="font-semibold">Please fix {keys.length === 1 ? "1 problem" : `${keys.length} problems`}:</p>
          <ul className="list-disc pl-5">{keys.map((k) => <li key={k}><a href={`#${k === "time" ? "time-0" : k}`}>{errors[k]}</a></li>)}</ul>
        </div>
      )}
      <div>
        <label htmlFor="restaurant" className="block text-sm">Restaurant</label>
        <select id="restaurant" name="restaurant" className="mt-1 min-h-11 w-full border border-ash px-3">
          {RESTAURANTS.map((r) => <option key={r.slug}>{r.name}</option>)}
        </select>
      </div>
      <div className="flex flex-wrap gap-3">
        <div className="flex-1">
          <label htmlFor="date" className="block text-sm">Date</label>
          <input id="date" name="date" type="date" className="mt-1 min-h-11 w-full border border-ash px-3" />
        </div>
        <div className="w-28">
          <label htmlFor="guests" className="block text-sm">Guests</label>
          <input id="guests" name="guests" type="number" min={1} max={6} defaultValue={2} className="mt-1 min-h-11 w-full border border-ash px-3" />
        </div>
      </div>
      <fieldset aria-describedby={errors.time ? "time-err" : undefined}>
        <legend className="text-sm">Time (required)</legend>
        <div className="mt-1 flex flex-wrap gap-2">
          {TIMES.map((t, i) => (
            <label key={t} className="flex min-h-11 min-w-16 cursor-pointer items-center justify-center rounded border border-ash px-3 has-checked:bg-bark has-checked:text-white">
              <input id={`time-${i}`} type="radio" name="time" value={t} className="sr-only" />{t} pm
            </label>
          ))}
        </div>
        {err("time")}
      </fieldset>
      <div>
        <label htmlFor="name" className="block text-sm">Full name (required)</label>
        <input id="name" name="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} className={inputCls("name")} />
        {err("name")}
      </div>
      <div>
        <label htmlFor="email" className="block text-sm">Email (required)</label>
        <input id="email" name="email" type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined} className={inputCls("email")} />
        {err("email")}
      </div>
      <div>
        <label htmlFor="phone" className="block text-sm">Phone</label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" className="mt-1 min-h-11 w-full border border-ash px-3" />
      </div>
      <div>
        <label htmlFor="notes" className="block text-sm">Allergies or occasion</label>
        <textarea id="notes" name="notes" className="mt-1 w-full border border-ash px-3 py-2" />
      </div>
      <button type="submit" className="min-h-11 bg-ember px-5 text-white">Book table</button>
    </form>
  )
}
