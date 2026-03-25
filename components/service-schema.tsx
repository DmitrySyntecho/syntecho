interface ServiceSchemaProps {
  name: string
  description: string
  url: string
  serviceType?: string
}

export function ServiceSchema({ name, description, url, serviceType = 'Software Development' }: ServiceSchemaProps) {
  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: name,
    description: description,
    url: `https://syntecho.com${url}`,
    provider: {
      '@type': 'Organization',
      name: 'Syntecho',
      url: 'https://syntecho.com',
      logo: 'https://syntecho.com/logo.png',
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
        telephone: '+1-347-878-4663',
        contactType: 'sales',
      },
    },
    serviceType: serviceType,
    areaServed: {
      '@type': 'Country',
      name: 'United States',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${name} Services`,
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: name,
          },
        },
      ],
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  )
}
