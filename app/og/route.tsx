import { ImageResponse } from 'next/og'
import { sceneForPath } from '@/lib/scenes'

export const runtime = 'edge'

const W = 1200
const H = 630

const geist = fetch(new URL('./Geist-Medium.ttf', import.meta.url)).then((r) => r.arrayBuffer())
const mono = fetch(new URL('./GeistMono-Regular.ttf', import.meta.url)).then((r) => r.arrayBuffer())

function toDataUrl(buf: ArrayBuffer, type: string) {
  let bin = ''
  const bytes = new Uint8Array(buf)
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000))
  return `data:${type};base64,${btoa(bin)}`
}

async function asset(origin: string, path: string, type: string) {
  try {
    const r = await fetch(new URL(path, origin))
    if (!r.ok) return null
    return toDataUrl(await r.arrayBuffer(), type)
  } catch {
    return null
  }
}

/** Breadcrumb-like label from the path: /web-development/tampa → "Web Development · Tampa". */
function label(path: string) {
  const parts = path.split('/').filter(Boolean).slice(0, 2)
  if (!parts.length) return 'Software Development'
  return parts
    .map((p) => p.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()))
    .join(' · ')
}

export async function GET(req: Request) {
  const { searchParams, origin } = new URL(req.url)
  const title = (searchParams.get('title') || 'Software Development Company').slice(0, 140)
  const path = searchParams.get('path') || '/'
  const scene = sceneForPath(path)

  const [fontMedium, fontMono, logo, photo] = await Promise.all([
    geist,
    mono,
    asset(origin, '/images/syntecho-logo.svg', 'image/svg+xml'),
    asset(origin, `/images/og-scenes/${scene}.jpg`, 'image/jpeg'),
  ])

  const size = title.length > 80 ? 46 : title.length > 55 ? 54 : title.length > 28 ? 62 : 72

  return new ImageResponse(
    (
      <div style={{ width: W, height: H, display: 'flex', position: 'relative', background: '#0d0b1a', fontFamily: 'Geist' }}>
        {photo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photo} alt="" width={720} height={630} style={{ position: 'absolute', right: 0, top: 0, width: 720, height: 630, objectFit: 'cover' }} />
        )}
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: W,
            height: H,
            display: 'flex',
            background: 'linear-gradient(90deg, #0d0b1a 0%, #0d0b1a 38%, rgba(13,11,26,0.7) 56%, rgba(13,11,26,0) 82%)',
          }}
        />
        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '56px 64px', width: 760, height: H }}>
          <div style={{ display: 'flex' }}>
            <div style={{ display: 'flex', alignItems: 'center', background: '#ffffff', borderRadius: 18, padding: '12px 22px' }}>
              {logo && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={logo} alt="Syntecho" width={150} height={60} />
              )}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 22, width: 632 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontFamily: 'GeistMono', fontSize: 22, color: '#a78bfa' }}>
              <div style={{ width: 14, height: 14, background: '#7c3aed', transform: 'rotate(45deg)' }} />
              {label(path)}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', width: 632, fontSize: size, lineHeight: 1.05, letterSpacing: -1.5, color: '#ffffff', fontWeight: 500 }}>{title}</div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 24, color: 'rgba(244,243,250,0.68)' }}>
            <div style={{ width: 48, height: 3, borderRadius: 2, background: '#0cd8d8' }} />
            syntecho.com
          </div>
        </div>
      </div>
    ),
    {
      width: W,
      height: H,
      fonts: [
        { name: 'Geist', data: fontMedium, weight: 500, style: 'normal' },
        { name: 'GeistMono', data: fontMono, weight: 400, style: 'normal' },
      ],
      headers: { 'Cache-Control': 'public, max-age=86400, s-maxage=31536000, immutable' },
    },
  )
}
