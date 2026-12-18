import type { Metadata } from 'next';
import { NewYorkPageClient } from './new-york-page-client';
import { newYorkFaqs } from './content';

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/new-york',
  },
  title: 'Software Development Company in New York | Syntecho',
  description:
    'Discover a leading software development company in New York, dedicated to driving business growth through innovative solutions and expert services tailored to your needs.',
  keywords:
    'software development company in new york, custom software development new york, saas development nyc, fintech software development new york',
  openGraph: {
    images: ogImage('Software Development Company in New York | Syntecho', '/new-york'),
    title: 'Software Development Company in New York | Syntecho',
    description:
      'Discover a leading software development company in New York, dedicated to driving business growth through innovative solutions and expert services tailored to your needs.',
    type: 'website',
    url: 'https://www.syntecho.com/new-york',
  },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: newYorkFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
};

export default function NewYorkPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <NewYorkPageClient />
    </main>
  );
}
