import { ITCompanyPage } from '@/components/it-company/it-company-page'
import { itCompanyCityPages } from '@/lib/it-company-document-content'

export default function ITCompanyWestPalmBeachPage() {
  return (
    <main>
      <ITCompanyPage config={itCompanyCityPages['west-palm-beach']} />
    </main>
  )
}
