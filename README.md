# banister-sample-restaurant-site

A sample website for **Halsted Table Group**, a fictional restaurant group with three restaurants in Chicago: Kettle & Crane, Lantern & Loaf and Pierline. The business and its details are made up. Phone numbers use the US 555-01xx fictional range, and emails use example.com.

The site exists so that [Banister](https://github.com/boolean-works/banister-accessibility-fix), the Boolean Works accessibility audit tool, has a real site to scan before and after fixing.

| Branch | Live | What it is |
|---|---|---|
| `main` | https://banister-sample-restaurant-site.vercel.app | The site as a typical template build ships it, with common accessibility problems left in. |
| `fixed` | https://banister-sample-restaurant-site-fix.vercel.app | The same site with the problems fixed in the code. No overlay widget. |

The two are deployed as separate Vercel projects (`banister-sample-restaurant-site` and `banister-sample-restaurant-site-fixed`; Vercel gave the second the shorter URL above), not as a preview deployment, because Vercel preview deployments sit behind login protection and a scanner can't reach them.

Both sites are noindex for every search engine (`robots` meta plus a `googleBot` rule), so the sample business never ranks as a real one. `archive.org_bot` is allowed. Crawling is allowed in robots.txt so engines can read the noindex tag.

## What was wrong on `main`, and the fix on `fixed`

| # | Problem on `main` | WCAG 2.2 | Fix on `fixed` |
|---|---|---|---|
| 1 | `<html>` has no `lang`, so screen readers guess the language | 3.1.1 | `lang="en-US"` |
| 2 | Pinch zoom turned off (`maximum-scale=1, user-scalable=no`) | 1.4.4 | Viewport allows zoom |
| 3 | Logo, carousel and card images have no `alt` | 1.1.1 | Real alt text on images that carry meaning, `alt=""` on decorative ones |
| 4 | Grey text (#a39e96 on cream, about 2.4:1) and white text on orange (about 2.9:1) | 1.4.3 | Darker tokens: #5f5a53 (6.1:1) and #a4501a with white (5.2:1) |
| 5 | `*:focus { outline: none }`, so keyboard users can't see where they are | 2.4.7 | A 3px `:focus-visible` outline |
| 6 | No skip link and no `<main>` | 2.4.1 | "Skip to content" link and a `<main>` landmark |
| 7 | Instagram icon link and carousel dots have no accessible name | 2.4.4, 4.1.2 | `aria-label` on the link; dots are real buttons with names |
| 8 | Carousel autoplays every 4 seconds with no pause | 2.2.2 | No autoplay; Previous and Next buttons; slide changes announced politely |
| 9 | Headings are styled `div`s and skip levels (h1 to h4) | 1.3.1 | Real `h1` and `h2` in order |
| 10 | "Read more" and "Click here" links | 2.4.4 | Link text says where it goes |
| 11 | Email, name and booking fields use placeholders instead of labels | 1.3.1, 3.3.2, 4.1.2 | Visible `<label>` on every field, with `autocomplete` (1.3.5) |
| 12 | "Sign up" and "Book table" are clickable `div`s that a keyboard can't reach | 2.1.1, 4.1.2 | Real `<button type="submit">` inside a `<form>` |
| 13 | Menu tabs are clickable `div`s | 2.1.1, 4.1.2 | `role="tablist"` with arrow-key navigation and `aria-selected` |
| 14 | Vegetarian and gluten-free shown only by green and orange dots | 1.4.1 | Text labels "V" and "GF", with full words for screen readers |
| 15 | Form errors shown only as a red border | 1.4.1, 3.3.1 | Error text tied to the field with `aria-describedby`, `aria-invalid`, and an error summary that takes focus |
| 16 | Time slots are 20px tall | 2.5.8 | 44px-tall radio buttons in a `fieldset` with a `legend` |
| 17 | Positive `tabindex` makes the tab order jump | 2.4.3 | Removed; tab order follows the page |
| 18 | Map iframes have no title | 4.1.2 | `title="Map of …"` |
| 19 | Opening hours laid out as a grid of `div`s | 1.3.1 | A table with row headers |
| 20 | List items with no list, an empty heading, duplicate `id`s | 1.3.1 | A real `<ul>`, the empty heading removed, unique ids |
| 21 | Links inside text only differ by colour | 1.4.1 | Links are underlined |

## Scan results

Banister scans both branches and shows the reports side by side. The live numbers and the date of each scan are on [the Banister compare page](https://banister-accessibility-fix.vercel.app/compare).

Automated tools find only part of the accessibility problems on a page. A clean scan of `fixed` doesn't mean the site meets WCAG 2.2 AA. The manual checks in Banister (keyboard order, screen reader names, captions, colour alone) still have to be done by a person.

## Run

```bash
pnpm install
pnpm dev            # http://localhost:3000
```

Next.js 16, TypeScript, Tailwind CSS v4. No environment variables and no outside services, apart from the OpenStreetMap embed on the locations page.

---

Banister is a Boolean Works product · [booleanworks.com](https://booleanworks.com). Business details shown are sample content.
