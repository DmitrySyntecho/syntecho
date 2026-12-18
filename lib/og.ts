/**
 * Per-page Open Graph image: /og?title=…&path=… renders a 1200×630 card with the
 * page title, the Syntecho logo and the page's Higgsfield scene (app/og/route.tsx).
 * Use inside `openGraph` / `twitter` metadata: `images: ogImage(title, '/route')`.
 */
export function ogImage(title: string, path = '/') {
  const clean = title.replace(/\s*[|–-]\s*Syntecho(?: Resources)?\s*$/i, "").trim()
  const url = `/og?title=${encodeURIComponent(clean)}&path=${encodeURIComponent(path)}`
  return [{ url, width: 1200, height: 630, alt: clean ? `${clean} | Syntecho` : 'Syntecho' }]
}
