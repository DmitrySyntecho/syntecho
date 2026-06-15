import React from "react"
import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import { Geist, Geist_Mono } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: 'Software Development Company | Syntecho',
    template: '%s',
  },
  description: 'Syntecho builds scalable enterprise software, AI solutions, mobile apps, and IT consulting services for growing businesses.',
  generator: 'v0.app',
  metadataBase: new URL('https://www.syntecho.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://syntecho.com',
    siteName: 'Syntecho',
    title: 'Software Development Company | Syntecho',
    description: 'Syntecho builds scalable enterprise software, AI solutions, mobile apps, and IT consulting services for growing businesses.',
    images: [
      {
        url: 'https://syntecho.com/syntecho_og_image.png',
        width: 1200,
        height: 630,
        alt: 'Syntecho - Software Development Company',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Software Development Company | Syntecho',
    description: 'Syntecho builds scalable enterprise software, AI solutions, mobile apps, and IT consulting services for growing businesses.',
    images: ['https://syntecho.com/syntecho_og_image.png'],
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export const viewport: Viewport = {
  themeColor: '#7C3AED',
}

// Organization Schema (JSON-LD)
const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Syntecho',
  url: 'https://syntecho.com',
  logo: 'https://syntecho.com/logo.png',
  description: 'Syntecho is a leading software development company offering custom software development, software development services, and expert software development agency solutions.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '700 S. Rosemary Ave, Suite 204',
    addressLocality: 'West Palm Beach',
    addressRegion: 'FL',
    postalCode: '33401',
    addressCountry: 'US',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+1-888-807-8315',
    contactType: 'sales',
    areaServed: 'US',
    availableLanguage: 'English',
  },
  sameAs: [],
}

// LocalBusiness Schema (JSON-LD)
const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Syntecho',
  image: 'https://syntecho.com/logo.png',
  '@id': 'https://syntecho.com',
  url: 'https://syntecho.com',
  telephone: '+1-888-807-8315',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '700 S. Rosemary Ave, Suite 204',
    addressLocality: 'West Palm Beach',
    addressRegion: 'FL',
    postalCode: '33401',
    addressCountry: 'US',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 26.7153,
    longitude: -80.0534,
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '09:00',
    closes: '18:00',
  },
  priceRange: '$$$$',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const ctmAccountId = process.env.NEXT_PUBLIC_CTM_ACCOUNT_ID

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* CallTrackingMetrics tracker — loaded as early as possible so fast
            form submits already have a visitor session (visitor_sid). */}
        {ctmAccountId && (
          <Script
            id="ctm-tracker"
            src={`https://${ctmAccountId}.tctm.co/t.js`}
            strategy="beforeInteractive"
          />
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  )
}
