import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const baseUrl = 'https://syntecho.com'

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api/',
          '/_next/',
          '/admin/',
          '/private/',
          '/qualify/thank-you',
          '/assessment/thank-you',
          '/estimator/results',
        ],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
