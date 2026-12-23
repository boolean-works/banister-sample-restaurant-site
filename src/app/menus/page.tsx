import type { Metadata } from "next"
import { MenuTabs } from "@/components/menu-tabs"

export const metadata: Metadata = { title: "Menus" }

export default function Menus() {
  return (
    <div className="px-6 py-10">
      <div className="font-serif text-4xl">Menus</div>
      <p className="mt-2 text-sm text-ash">Green dot = vegetarian. Orange dot = gluten-free. Menus change with the seasons. <a href="/menus.pdf" className="text-ember">Click here</a> for the printable menu.</p>
      <div className="mt-6"><MenuTabs /></div>
    </div>
  )
}
