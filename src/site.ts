/** Fictional sample business for Banister's before/after demo. */
export const GROUP = "Halsted Table Group"
// Vercel sets VERCEL_PROJECT_PRODUCTION_URL at build time, so each project (main and fixed) gets its own URL.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL
  ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
export const RESTAURANTS = [
  { slug: "kettle", name: "Kettle & Crane", area: "West Loop", cuisine: "Wood-fired brasserie", img: "/img/kettle.svg", phone: "(312) 555-0141", hours: [["Mon-Thu", "5pm-10pm"], ["Fri-Sat", "5pm-11pm"], ["Sun", "4pm-9pm"]], bbox: "-87.66,41.877,-87.64,41.889" },
  { slug: "lantern", name: "Lantern & Loaf", area: "Andersonville", cuisine: "Bakery and all-day café", img: "/img/lantern.svg", phone: "(312) 555-0152", hours: [["Tue-Thu", "5pm-10pm"], ["Fri-Sat", "5pm-11pm"], ["Sun", "11am-3pm"]], bbox: "-87.675,41.975,-87.66,41.985" },
  { slug: "pier", name: "Pierline", area: "Streeterville", cuisine: "Oysters and Great Lakes fish", img: "/img/pier.svg", phone: "(312) 555-0163", hours: [["Mon-Sun", "11:30am-10pm"]], bbox: "-87.625,41.888,-87.61,41.896" },
] as const

export const MENU: Record<string, { section: string; items: { name: string; desc: string; price: string; veg?: boolean; gf?: boolean }[] }[]> = {
  kettle: [
    { section: "To start", items: [
      { name: "Charred carrots", desc: "Whipped feta, dukkah, honey", price: "$14", veg: true, gf: true },
      { name: "Smoked trout rillettes", desc: "Rye toast, pickled shallot", price: "$16" },
    ] },
    { section: "From the fire", items: [
      { name: "Braised short rib", desc: "Celeriac, horseradish, jus", price: "$38", gf: true },
      { name: "Half chicken", desc: "Grilled lemon, salsa verde", price: "$29", gf: true },
      { name: "Mushroom farro", desc: "Maitake, parmesan, herbs", price: "$24", veg: true },
    ] },
  ],
  lantern: [
    { section: "All day", items: [
      { name: "Sourdough and cultured butter", desc: "Baked here every morning", price: "$7", veg: true },
      { name: "Shakshuka", desc: "Eggs, peppers, feta, grilled bread", price: "$15", veg: true },
      { name: "Smoked whitefish toast", desc: "Rye, dill, pickled onion", price: "$16" },
      { name: "Almond cake", desc: "Orange, crème fraîche", price: "$8", veg: true, gf: true },
    ] },
  ],
  pier: [
    { section: "Raw bar", items: [
      { name: "Oysters, half dozen", desc: "Mignonette, lemon", price: "$21", gf: true },
      { name: "Whitefish crudo", desc: "Lake Superior whitefish, citrus, chili", price: "$18", gf: true },
    ] },
    { section: "Mains", items: [
      { name: "Walleye and chips", desc: "Malt vinegar aioli", price: "$27" },
      { name: "Lake perch", desc: "Brown butter, capers, potatoes", price: "$31" },
    ] },
  ],
}
