import type { Metadata } from 'next'
import { ogImage } from '@/lib/og'

export const metadata: Metadata = {
  alternates: {
    canonical: '/qualify',
  },
  title: 'Get Qualified | Start Your Project | Syntecho',
  description: 'Answer a few quick questions to help us understand your project needs. Get matched with the right Syntecho team for your custom software, AI, or IT consulting project.',
  openGraph: {
    title: 'Get Qualified | Start Your Project | Syntecho',
    description: 'Answer a few quick questions to help us understand your project needs.',
    type: 'website',
    images: ogImage('Get Qualified | Start Your Project', '/qualify'),
  },
}

export default function QualifyLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
