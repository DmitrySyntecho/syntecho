import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/redesign/motion'

const services = [
  { icon: 'web', title: 'Web development', text: 'Scalable web applications built with modern technology.', href: '/web-development' },
  { icon: 'mobile', title: 'Mobile development', text: 'Native iOS and Android apps that people enjoy using.', href: '/mobile-app-development' },
  { icon: 'ai', title: 'AI software development', text: 'Machine learning and AI-powered solutions.', href: '/ai-software-development' },
  { icon: 'cloud', title: 'Cloud solutions', text: 'AWS, Azure and Google Cloud expertise.', href: '/cloud-migration' },
  { icon: 'custom', title: 'Custom software', text: 'Enterprise-grade custom software systems.', href: '/custom-software-development' },
  { icon: 'data', title: 'Data & analytics', text: 'Turn data into business intelligence you can act on.', href: '/data-analytics' },
  { icon: 'saas', title: 'SaaS development', text: 'Build and scale multi-tenant platforms.', href: '/saas-development' },
  { icon: 'consulting', title: 'IT consulting', text: 'Strategic technology guidance and support.', href: '/it-consulting' },
]

export function RdServices() {
  return (
    <section className="rd-white py-24 md:py-32">
      <div className="rd-container flex flex-col gap-14 md:gap-16">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
          <Reveal from="left" className="flex flex-col gap-5">
            <span className="rd-kicker">
              <span className="rd-shard" aria-hidden="true" />
              Services
            </span>
            <h2 className="rd-h2">Core services we offer</h2>
          </Reveal>
          <Reveal from="right">
            <p className="rd-lead lg:max-w-[460px] lg:justify-self-end" style={{ color: 'var(--rd-text-2)' }}>
              Software development services shaped around how your business actually runs.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal key={s.href} from={i % 4 < 2 ? 'left' : 'right'} delay={(i % 4) * 0.06 + Math.floor(i / 4) * 0.1}>
              <Link href={s.href} className="rd-card rd-card-light group flex h-full flex-row items-start gap-5 p-5 sm:flex-col sm:items-stretch sm:gap-8 sm:p-6">
                <div className="flex items-start justify-between">
                  <div className="rd-icon h-14 w-14 sm:h-[72px] sm:w-[72px]">
                    <img src={`/icons/home/${s.icon}.svg`} alt="" width={50} height={50} />
                  </div>
                  <ArrowUpRight
                    className="hidden h-5 w-5 sm:block transition-all duration-500 [transition-timing-function:var(--rd-ease)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    style={{ color: 'var(--rd-text-3)' }}
                  />
                </div>
                <div className="flex flex-1 flex-col gap-1.5 sm:mt-auto sm:flex-none sm:gap-2">
                  <h3 className="rd-h3 transition-colors duration-500 group-hover:text-[color:var(--rd-accent)]">{s.title}</h3>
                  <p className="rd-body" style={{ color: 'var(--rd-text-2)' }}>
                    {s.text}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
