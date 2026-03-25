import React from 'react'
import Image from 'next/image'

interface TestimonialCardProps {
  quote: string
  author: string
  title: string
  avatarSrc: string
  avatarAlt: string
}

export function TestimonialCard({
  quote,
  author,
  title,
  avatarSrc,
  avatarAlt,
}: TestimonialCardProps) {
  return (
    <div className="card-standard">
      <blockquote className="mb-6">
        <p className="text-lg text-slate-600 italic">"{quote}"</p>
      </blockquote>
      
      <div className="flex items-center gap-4">
        <Image
          src={avatarSrc}
          alt={avatarAlt}
          width={48}
          height={48}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <p className="font-semibold text-slate-900">{author}</p>
          <p className="text-sm text-slate-600">{title}</p>
        </div>
      </div>
    </div>
  )
}
