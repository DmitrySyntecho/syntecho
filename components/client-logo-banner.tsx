import React from 'react'
import Image from 'next/image'

interface ClientLogoBannerProps {
  title?: string
  subtitle?: string
}

const clientLogos = [
  { name: 'Acme Corp' },
  { name: 'TechFlow' },
  { name: 'DataSync' },
  { name: 'CloudBase' },
  { name: 'ScaleUp' },
]

export function ClientLogoBanner({ 
  title = 'Trusted by Leading Companies', 
  subtitle,
}: ClientLogoBannerProps) {
  return (
    <section className="py-16 bg-slate-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <p className="text-center text-sm font-medium text-slate-500 mb-8">{title}</p>
        
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {clientLogos.map((logo, index) => (
            <div 
              key={index} 
              className="flex items-center justify-center h-10 px-4 text-slate-400 font-semibold text-lg grayscale opacity-60 hover:grayscale-0 hover:opacity-100 hover:text-slate-600 transition-all"
            >
              {logo.name}
            </div>
          ))}
        </div>
        
        {subtitle && <p className="text-center text-slate-500 text-sm mt-6">{subtitle}</p>}
      </div>
    </section>
  )
}
