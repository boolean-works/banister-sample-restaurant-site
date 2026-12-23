import type { Metadata, Viewport } from "next"
import { Footer, Header } from "@/components/chrome"
import { GROUP, SITE_URL } from "@/site"
import "./globals.css"

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: GROUP, template: `%s · ${GROUP}` },
  description: "Three neighborhood restaurants in Chicago. Sample site for Banister's accessibility before/after demo.",
  // Sample business: noindex for every search engine so it never ranks as a real restaurant group.
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  other: { "archive.org_bot": "index, follow" },
}

// Zoom is allowed (it was disabled with maximum-scale=1, user-scalable=no).
export const viewport: Viewport = { width: "device-width", initialScale: 1 }

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-US">
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
