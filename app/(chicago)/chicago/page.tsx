import type { Metadata } from 'next';
import { ChicagoPageClient } from './chicago-page-client';
import { chicagoFaqs } from './content';

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/chicago',
  },
  title: 'Custom Software Development Company in Chicago | Syntecho',
  description:
    'Discover a leading software development company in Chicago, dedicated to driving business growth through innovative solutions and expert services tailored to your needs.',
  keywords:
    'software development company in chicago, custom software development chicago, enterprise software development chicago, software developer chicago',
  openGraph: {
    images: ogImage('Custom Software Development Company in Chicago | Syntecho', '/chicago'),
    title: 'Custom Software Development Company in Chicago | Syntecho',
    description:
      'Discover a leading software development company in Chicago, dedicated to driving business growth through innovative solutions and expert services tailored to your needs.',
    type: 'website',
    url: 'https://www.syntecho.com/chicago',
  },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: chicagoFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
};

export default function ChicagoPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ChicagoPageClient />
    </main>
  );
}
