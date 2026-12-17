import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import * as si from 'simple-icons'
import { Reveal } from '@/components/redesign/motion'

type Icon = { title: string; path: string; hex: string }

const pick = (...icons: Icon[]) => icons

const row1 = pick(
  si.siHubspot, si.siStripe, si.siQuickbooks, si.siOdoo, si.siZapier, si.siMake, si.siPostgresql,
  si.siGooglecloud, si.siCloudflare, si.siShopify, si.siXero, si.siAirtable, si.siNotion, si.siN8n,
  si.siAnthropic, si.siSupabase,
)
const row2 = pick(
  si.siGoogle, si.siGmail, si.siGooglesheets, si.siWordpress, si.siJira, si.siGithub, si.siMailchimp,
  si.siCalendly, si.siZoom, si.siAsana, si.siClickup, si.siFigma, si.siDocker, si.siNodedotjs, si.siReact,
  si.siNextdotjs, si.siPython,
)

/** Dark brand colors would vanish on ink, so hover falls back to white for them. */
function hoverColor(hex: string) {
  const n = parseInt(hex, 16)
  const lum = (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255
  return lum < 0.28 ? '#ffffff' : `#${hex}`
}

function Track({ icons, hidden }: { icons: Icon[]; hidden?: boolean }) {
  return (
    <ul className="rd-marquee-track" aria-hidden={hidden || undefined}>
      {icons.map((i) => (
        <li key={i.title} className="rd-logo" style={{ ['--brand' as string]: hoverColor(i.hex) }}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={i.path} />
          </svg>
          {i.title}
        </li>
      ))}
    </ul>
  )
}

/**
 * Two identical layers run the same animation: muted underneath, full brand
 * color on top. The top layer is masked to the middle, so a logo lights up as
 * it passes the center and fades back to grey on the way out.
 */
function Row({ icons, dir, dur }: { icons: Icon[]; dir: 'left' | 'right'; dur: string }) {
  const style = { ['--dur' as string]: dur }
  return (
    <div className="rd-marquee-row">
      <div className="rd-marquee" data-dir={dir} style={style}>
        <Track icons={icons} />
        <Track icons={icons} hidden />
      </div>
      <div className="rd-marquee rd-marquee-lit" data-dir={dir} style={style} aria-hidden="true">
        <Track icons={icons} hidden />
        <Track icons={icons} hidden />
      </div>
    </div>
  )
}

export function RdIntegrations() {
  return (
    <section className="rd-dark relative overflow-hidden pt-8 pb-24 md:pt-12 md:pb-32">
      <div className="rd-container">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-16">
          <Reveal from="left" className="flex flex-col gap-5">
            <span className="rd-kicker">
              <span className="rd-shard" aria-hidden="true" />
              Integrations
            </span>
            <h2 className="rd-h2 text-white">Connect your systems. Centralize your data. Automate decisions.</h2>
          </Reveal>
          <Reveal from="right" className="flex flex-col items-start gap-6">
            <p className="rd-lead" style={{ color: 'var(--rd-on-dark-2)' }}>
              We build secure connections between ERP, CRM, finance, marketing and internal tools, so data flows
              automatically and AI can work on top of it.
            </p>
            <Link href="/tools/ai-readiness-assessment" className="rd-btn rd-btn-ghost">
              Get an integration assessment
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </div>

      <Reveal from="up" delay={0.1} className="mt-14 flex flex-col gap-3 md:mt-16">
        <Row icons={row1} dir="left" dur="70s" />
        <Row icons={row2} dir="right" dur="76s" />
      </Reveal>
    </section>
  )
}
