import type { Metadata } from "next"
import { MenuTabs } from "@/components/menu-tabs"

export const metadata: Metadata = { title: "Menus" }

export default function Menus() {
  return (
    <div className="px-6 py-10">
      <h1 className="font-serif text-4xl">Menus</h1>
      {/* Was "green dot / orange dot": colour was the only way to tell. Now a text label too. */}
      <p className="mt-2 text-sm text-ash">V = vegetarian. GF = gluten-free. Menus change with the seasons. Ask your server about allergies.</p>
      <div className="mt-6"><MenuTabs /></div>
    </div>
  )
}
