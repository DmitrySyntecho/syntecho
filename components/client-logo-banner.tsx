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
    <section className="py-16 bg-slate-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <p className="text-center text-sm font-medium uppercase tracking-widest text-slate-500 mb-10">{title}</p>
        
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-6">
          {industries.map((industry, index) => {
            const Icon = industry.icon
            return (
              <Link 
                key={index} 
                href={industry.href}
                className="group flex flex-col items-center justify-center gap-3 p-4 rounded-xl bg-white border border-slate-100 hover:border-violet-200 hover:shadow-lg hover:shadow-violet-100/50 transition-all duration-300"
              >
                <div className={`p-3 rounded-lg bg-slate-50 group-hover:bg-violet-50 transition-colors ${industry.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-xs font-medium text-slate-600 text-center group-hover:text-violet-700 transition-colors">
                  {industry.name}
                </span>
              </Link>
            )
          })}
        </div>
        
        {subtitle && <p className="text-center text-slate-500 text-sm mt-8">{subtitle}</p>}
      </div>
    </section>
  )
}
