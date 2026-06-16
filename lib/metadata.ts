import type { Metadata } from 'next'

export function generatePageMetadata(params: {
  title: string
  description: string
  keywords?: string[]
  path?: string
  image?: string
}): Metadata {
  const {
    title,
    description,
    keywords = [],
    path = '',
    image = '/og-image.png',
  } = params

  const url = `https://www.syntecho.com${path}`

  return {
    title,
    description,
    keywords: keywords.join(', '),
    openGraph: {
      title,
      description,
      type: 'website',
      url,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: 'Syntecho - Business Systems & Software Development',
        },
      ],
      siteName: 'Syntecho',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
    alternates: {
      canonical: url,
    },
    robots: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  }
}
