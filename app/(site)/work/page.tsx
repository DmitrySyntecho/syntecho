import type { Metadata } from 'next'
import { WorkPageClient } from './work-page-client'

export const metadata: Metadata = {
  title: 'Our Works | Custom Software Case Studies | Syntecho',
  description: "Explore Syntecho's portfolio of custom software development, ERP integrations, and IT consulting case studies.",
}

export default function WorkPage() {
  return <WorkPageClient />
}
