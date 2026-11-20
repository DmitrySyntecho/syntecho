import { OffshoreSoftwareDevelopmentPage } from '@/components/offshore-software-development/offshore-software-development-page'
import {
  offshoreNashvilleFaqs,
  offshoreSiteCityPages,
} from '@/lib/offshore-software-development-document-content'

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: offshoreNashvilleFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function OffshoreSoftwareDevelopmentNashvillePage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <OffshoreSoftwareDevelopmentPage config={offshoreSiteCityPages.nashville} />
    </main>
  )
}
