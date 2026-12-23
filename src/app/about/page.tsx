import type { Metadata } from "next"
import { GROUP } from "@/site"

export const metadata: Metadata = { title: "About" }

export default function About() {
  return (
    <div className="px-6 py-10">
      <h1 className="font-serif text-4xl">About us</h1>
      <h2 className="mt-6 font-serif text-2xl"></h2>
      <p className="mt-3 max-w-2xl text-ash">{GROUP} started with one wood-fired kitchen in the West Loop. Today we run three restaurants, each with its own chef and menu, sharing suppliers from farms across Illinois, Wisconsin and Michigan.</p>
      <h5 className="mt-8 font-serif text-xl">What we care about</h5>
      <li>Cooking with what's in season around the Great Lakes</li>
      <li>Paying our teams fairly, with health cover from day one</li>
      <li>Being a good neighbor</li>
      <h5 className="mt-8 font-serif text-xl">Private dining</h5>
      <p className="mt-2 max-w-2xl text-ash">Each restaurant has a private room for 12 to 30 guests. Email events@example.com.</p>
      <div className="mt-6 flex gap-4">
        <a href="mailto:events@example.com" id="contact">Email us</a>
        <a href="/reservations" id="contact">Book</a>
      </div>
    </div>
  )
}
