import React from 'react'
import Link from 'next/link'
import { 
  Landmark, 
  HeartPulse, 
  ShoppingCart, 
  Truck, 
  Building2, 
  Briefcase,
  Factory,
  GraduationCap
} from 'lucide-react'

interface IndustryBannerProps {
  title?: string
  subtitle?: string
}

const industries = [
  { 
    name: 'Finance & Banking', 
    icon: Landmark, 
    href: '/fintech-software-development',
    color: 'text-emerald-600'
  },
  { 
    name: 'Healthcare', 
    icon: HeartPulse, 
    href: '/healthcare-software-development',
    color: 'text-rose-600'
  },
  { 
    name: 'E-commerce', 
    icon: ShoppingCart, 
    href: '/ecommerce-software-development',
    color: 'text-violet-600'
  },
  { 
    name: 'Logistics', 
    icon: Truck, 
    href: '/logistics-software-development',
    color: 'text-amber-600'
  },
  { 
    name: 'Real Estate', 
    icon: Building2, 
    href: '/real-estate-software-development',
    color: 'text-sky-600'
  },
  { 
    name: 'Insurance', 
    icon: Briefcase, 
    href: '/insurance-software-development',
    color: 'text-indigo-600'
  },
  { 
    name: 'Manufacturing', 
    icon: Factory, 
    href: '/erp-software-development',
    color: 'text-slate-600'
  },
  { 
    name: 'Education', 
    icon: GraduationCap, 
    href: '/education-software-development',
    color: 'text-teal-600'
  },
]

export function ClientLogoBanner({
  title = 'Industries We Serve',
  subtitle,
}: IndustryBannerProps) {
  return (
    <section className="rd rd-paper py-14 md:py-16">
      <div className="rd-container flex flex-col gap-8">
        <p className="rd-kicker justify-center self-center">
          <span className="rd-shard" aria-hidden="true" />
          {title}
        </p>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {industries.map((industry) => {
            const Icon = industry.icon
            return (
              <Link
                key={industry.href}
                href={industry.href}
                className="rd-card rd-card-light group flex flex-col items-center justify-center gap-3 px-3 py-5 text-center"
              >
                <span className="rd-icon h-11 w-11 rounded-[12px]">
                  <Icon className="h-5 w-5" style={{ color: '#a78bfa' }} strokeWidth={1.75} />
                </span>
                <span className="text-[14px] font-medium leading-tight transition-colors duration-500 group-hover:text-[color:var(--rd-accent)]" style={{ color: 'var(--rd-text)' }}>
                  {industry.name}
                </span>
              </Link>
            )
          })}
        </div>

        {subtitle && <p className="text-center text-[14px]" style={{ color: 'var(--rd-text-3)' }}>{subtitle}</p>}
      </div>
    </section>
  )
}
