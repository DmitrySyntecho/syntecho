import Image from 'next/image'
import { FadeIn } from '@/components/fade-in'

const platforms = [
  {
    name: 'Odoo',
    description: 'All-in-one ERP',
    initial: 'Od',
    color: 'oklch(0.58 0.23 290)',
    bgColor: 'oklch(0.58 0.23 290 / 0.12)',
    image: '/images/platforms/odoo.jpg',
  },
  {
    name: 'Salesforce',
    description: 'Enterprise CRM',
    initial: 'Sf',
    color: 'oklch(0.7 0.18 250)',
    bgColor: 'oklch(0.7 0.18 250 / 0.12)',
    image: '/images/platforms/salesforce.jpg',
  },
  {
    name: 'Stripe',
    description: 'Payments & billing',
    initial: 'St',
    color: 'oklch(0.58 0.23 290)',
    bgColor: 'oklch(0.58 0.23 290 / 0.12)',
    image: '/images/platforms/stripe.jpg',
  },
  {
    name: 'QuickBooks',
    description: 'Accounting',
    initial: 'QB',
    color: 'oklch(0.72 0.19 145)',
    bgColor: 'oklch(0.72 0.19 145 / 0.12)',
    image: '/images/platforms/quickbooks.jpg',
  },
  {
    name: 'HubSpot',
    description: 'Marketing & CRM',
    initial: 'Hs',
    color: 'oklch(0.75 0.18 60)',
    bgColor: 'oklch(0.75 0.18 60 / 0.12)',
    image: '/images/platforms/hubspot.jpg',
  },
  {
    name: 'GoHighLevel',
    description: 'Agency platform',
    initial: 'GH',
    color: 'oklch(0.72 0.15 195)',
    bgColor: 'oklch(0.72 0.15 195 / 0.12)',
    image: '/images/platforms/gohighlevel.jpg',
  },
]

const additionalPlatforms = [
  'AWS', 'Cloudflare', 'Vercel', 'Zapier', 'Make', 'OpenAI',
  'PostgreSQL', 'Xero', 'CallRail', 'Twilio', 'Shopify', 'WordPress',
]

export function TechSection() {
  return (
    <section className="section-light relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn>
          <div className="text-center">
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Platforms</span>
            <h2 className="mt-4 text-3xl font-bold md:text-4xl text-balance" style={{ color: 'oklch(0.15 0.02 285)' }}>
              Platforms we work with
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-relaxed" style={{ color: 'oklch(0.4 0.02 285)' }}>
              We integrate, extend, and build on top of the platforms your business already uses.
            </p>
          </div>
        </FadeIn>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {platforms.map((platform, index) => (
            <FadeIn key={platform.name} delay={index * 80}>
              <div
                className="group relative overflow-hidden rounded-2xl border transition-shadow duration-300 hover:shadow-lg"
                style={{ backgroundColor: 'oklch(1 0 0)', borderColor: 'oklch(0.9 0.01 285)' }}
              >
                {/* Background screenshot - fades from visible at top to transparent at bottom */}
                <div className="relative h-28 w-full overflow-hidden">
                  <Image
                    src={platform.image}
                    alt={`${platform.name} dashboard`}
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  {/* Gradient fade to card background */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background: 'linear-gradient(to bottom, transparent 0%, oklch(1 0 0 / 0.3) 50%, oklch(1 0 0) 100%)',
                    }}
                  />
                </div>

                {/* Card content overlapping the image bottom */}
                <div className="relative -mt-4 flex items-center gap-4 px-5 pb-5">
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-sm font-bold shadow-sm ring-2 ring-white"
                    style={{ backgroundColor: platform.bgColor, color: platform.color }}
                  >
                    {platform.initial}
                  </div>
                  <div>
                    <h3 className="text-base font-semibold" style={{ color: 'oklch(0.15 0.02 285)' }}>{platform.name}</h3>
                    <p className="text-sm" style={{ color: 'oklch(0.45 0.02 285)' }}>{platform.description}</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={500}>
          <div className="mt-10 text-center">
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em]" style={{ color: 'oklch(0.5 0.02 285)' }}>
              Plus dozens more
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
              {additionalPlatforms.map((name) => (
                <span key={name} className="text-sm font-medium" style={{ color: 'oklch(0.55 0.02 285)' }}>
                  {name}
                </span>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
