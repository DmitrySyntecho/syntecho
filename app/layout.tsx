import React from "react"
import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import { Geist, Geist_Mono } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import { SiteHeader } from '@/components/site-header'
import { HeadingGuard } from '@/components/redesign/heading-guard'
import { CTMScanner } from '@/components/ctm-scanner'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: 'Software Development Company | Syntecho',
    template: '%s',
  },
  description: 'Syntecho builds scalable enterprise software, AI solutions, mobile apps, and IT consulting services for growing businesses.',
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
  // Icons are provided via the Next.js file convention: app/icon.svg,
  // app/apple-icon.png, app/favicon.ico. Next emits versioned (cache-busted)
  // <link> tags automatically, so updated icons refresh in browsers.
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
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID
  // CTM account id for the tracking script (Numbers → Tracking Code). Creates
  // the visitor session that fills Session Data when forms send visitor_sid.
  const ctmAccountId = process.env.NEXT_PUBLIC_CTM_ACCOUNT_ID?.trim()

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Google Tag Manager — GA4 / Ads. Prefer NOT to also load the CTM
            tracker inside GTM when NEXT_PUBLIC_CTM_ACCOUNT_ID is set (double
            install breaks session attribution). */}
        {gtmId && (
          <Script id="gtm" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}
          </Script>
        )}
        {/* CallTrackingMetrics tracker — must run so __ctm / __ctmid exist
            before form submit; otherwise leads land without Session Data. */}
        {ctmAccountId && (
          <Script
            id="ctm-tracker"
            src={`https://${ctmAccountId}.tctm.co/t.js`}
            strategy="afterInteractive"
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
        <noscript>
          <style>{`
            .fade-in-nojs {
              opacity: 1 !important;
              transform: none !important;
            }
          `}</style>
        </noscript>
      </head>
      <body className="font-sans antialiased">
        {gtmId && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              height="0"
              width="0"
              style={{ display: 'none', visibility: 'hidden' }}
            />
          </noscript>
        )}
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          forcedTheme="light"
          disableTransitionOnChange
        >
          <SiteHeader />
          {children}
          <CTMScanner />
          <HeadingGuard />
        </ThemeProvider>
      </body>
    </html>
  )
}
