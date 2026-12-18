import type { Metadata } from 'next'
import { ogImage } from '@/lib/og'

export const metadata: Metadata = {
  alternates: {
    canonical: '/work',
  },
  title: 'Our Work | Software Development Portfolio | Syntecho',
  description: 'Explore Syntecho\'s portfolio of software development projects. See how we have helped businesses build scalable digital products.',
  openGraph: {
    title: 'Our Work | Software Development Portfolio | Syntecho',
    description: 'Explore Syntecho\'s portfolio of software development projects. See how we have helped businesses build scalable digital products.',
    type: 'website',
    images: ogImage('Our Work | Software Development Portfolio', '/work'),
  },
}

export default function WorkLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
