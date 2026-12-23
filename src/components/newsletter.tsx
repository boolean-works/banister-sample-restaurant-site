"use client"
import { useState } from "react"

export function Newsletter() {
  const [msg, setMsg] = useState("")
  return (
    <section aria-labelledby="news-h" className="mt-12 rounded bg-white p-6">
      <h2 id="news-h" className="font-serif text-2xl">Get our seasonal menus by email</h2>
      <form className="mt-3 flex flex-wrap items-end gap-2" onSubmit={(e) => { e.preventDefault(); setMsg("Thanks. This is a sample site, so nothing was sent.") }}>
        <div>
          <label htmlFor="news-email" className="block text-sm">Email address</label>
          <input id="news-email" type="email" required autoComplete="email" className="mt-1 min-h-11 w-64 border border-ash px-3" />
        </div>
        <button type="submit" className="min-h-11 bg-bark px-4 text-white">Sign up</button>
      </form>
      <p role="status" className="mt-2 text-sm">{msg}</p>
    </section>
  )
}
