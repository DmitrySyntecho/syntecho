import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Check } from 'lucide-react'
import { Reveal } from '@/components/redesign/motion'

const capabilities = [
  'Custom software tailored to your processes',
  'AI automation to remove repetitive work',
  'ERP systems to centralize operations',
  'API integrations to connect everything',
  'Dashboards for real-time visibility',
]

export function RdSolution() {
  return (
    <section className="rd-dark py-24 md:py-32">
      <div className="rd-container grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal from="left" className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[20px]" style={{ boxShadow: '0 0 0 1px var(--rd-line-dark)' }}>
            <Image
              src="/images/home-redesign/solution.webp"
              alt="A system architecture diagram glowing on a glass-topped desk next to a crystal bird"
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
          <div
            className="absolute bottom-5 left-5 flex items-center gap-4 rounded-[14px] px-5 py-4 backdrop-blur-xl"
            style={{ background: 'rgba(13, 11, 26, 0.78)', boxShadow: '0 0 0 1px var(--rd-line-dark) inset' }}
          >
            <span className="text-[32px] font-medium leading-none tracking-[-0.03em] text-white">50+</span>
            <span className="text-[14px] leading-tight" style={{ color: 'var(--rd-on-dark-2)' }}>
              projects
              <br />
              delivered
            </span>
          </div>
        </Reveal>

        <Reveal from="right" className="flex flex-col gap-6">
          <span className="rd-kicker">
            <span className="rd-shard" aria-hidden="true" />
            How we help
          </span>
          <h2 className="rd-h2 text-white">We build the systems that run your business</h2>
          <p className="text-[22px] font-medium leading-snug text-white">We don&apos;t sell software.</p>
          <p className="rd-lead" style={{ color: 'var(--rd-on-dark-2)' }}>
            We design and implement the infrastructure behind your business: the systems that connect your
            operations, automate workflows and give you full control.
          </p>
          <ul className="flex flex-col gap-3 pt-2">
            {capabilities.map((c) => (
              <li key={c} className="flex items-start gap-3 text-[16px] leading-snug" style={{ color: 'var(--rd-on-dark-2)' }}>
                <Check className="mt-0.5 h-4 w-4 flex-none" style={{ color: 'var(--rd-signal)' }} />
                {c}
              </li>
            ))}
          </ul>
          <p className="pt-2 text-[17px] font-medium text-white">Everything works together, as one system.</p>
          <div className="pt-2">
            <Link href="/how-we-work" className="rd-link">
              See how we work
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
