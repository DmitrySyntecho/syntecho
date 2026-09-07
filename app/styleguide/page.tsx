import type { Metadata } from 'next'
import { StyleguideShell } from './styleguide-shell'

export const metadata: Metadata = {
  title: 'Brand & UI Style Guide | Syntecho',
  description:
    'The Syntecho brand and interface system: logo, colour, typography, spacing, components, motion, design tokens, banner and social formats, and the full asset download centre.',
  alternates: { canonical: '/styleguide' },
  // A working reference, not a landing page — kept out of the index so it never
  // competes with the service pages it documents.
  robots: { index: false, follow: false },
}

export default function StyleguidePage() {
  return <StyleguideShell />
}
