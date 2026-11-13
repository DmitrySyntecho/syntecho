import { ITCompanyPage } from '@/components/it-company/it-company-page'
import { itCompanyCityPages } from '@/lib/it-company-document-content'

export default function ITCompanyNashvillePage() {
  return (
    <main>
      <ITCompanyPage config={itCompanyCityPages.nashville} />
    </main>
  )
}
