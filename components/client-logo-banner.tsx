import React from 'react'
import Image from 'next/image'

interface ClientLogoBannerProps {
  title?: string
  subtitle?: string
  logos: Array<{
    src: string
    alt: string
  }>
}

export function ClientLogoBanner({ 
  title = 'Trusted by Leading Companies', 
  subtitle,
  logos 
}: ClientLogoBannerProps) {
  return (
    <div className="section-spacing bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">{title}</h2>
          {subtitle && <p className="text-slate-600">{subtitle}</p>}
        </div>
        
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-5 items-center justify-items-center">
          {logos.map((logo, index) => (
            <div key={index} className="grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all">
              <Image
                src={logo.src}
                alt={logo.alt}
                width={120}
                height={60}
                className="h-12 w-auto"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
