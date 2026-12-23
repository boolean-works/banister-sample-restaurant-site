import type { Metadata } from "next"
import { ReservationForm } from "@/components/reservation-form"

export const metadata: Metadata = { title: "Reservations" }

export default function Reservations() {
  return (
    <div className="px-6 py-10">
      <div className="font-serif text-4xl">Book a table</div>
      <p className="mt-2 text-sm text-ash">Parties of 7 or more, call the restaurant.</p>
      <div className="mt-6"><ReservationForm /></div>
    </div>
  )
}
