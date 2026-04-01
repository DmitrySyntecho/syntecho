import type { Metadata } from 'next'

export const metadata: Metadata = {
  alternates: {
    canonical: '/work',
  },
  title: 'Our Work | Case Studies & Projects | Syntecho',
  description: 'Explore Syntecho project case studies and client success stories. See how we build custom software, AI automation systems, and enterprise solutions for growing businesses.',
  openGraph: {
    title: 'Our Work | Case Studies & Projects | Syntecho',
    description: 'Explore Syntecho project case studies and client success stories.',
    type: 'website',
  },
}

export default function WorkLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
