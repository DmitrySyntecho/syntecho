import { OffshoreSoftwareDevelopmentPage } from '@/components/offshore-software-development/offshore-software-development-page'
import {
  offshoreSiteCityPages,
  offshoreWestPalmBeachFaqs,
} from '@/lib/offshore-software-development-document-content'

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: offshoreWestPalmBeachFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function OffshoreSoftwareDevelopmentWestPalmBeachPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <OffshoreSoftwareDevelopmentPage config={offshoreSiteCityPages['west-palm-beach']} />
    </main>
  )
}
