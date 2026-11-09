import { notFound } from 'next/navigation'
import { AutomotiveSoftwareDevelopmentPage } from '@/components/automotive-software-development/automotive-software-development-page'
import { automotiveCityPages } from '@/lib/automotive-software-development-city'

export function generateStaticParams() {
  return Object.keys(automotiveCityPages).map((city) => ({ city }))
}

export default async function AutomotiveSoftwareDevelopmentCityPage({
  params,
}: {
  params: Promise<{ city: string }>
}) {
  const { city } = await params
  const config = automotiveCityPages[city]

  if (!config) {
    notFound()
  }

  return (
    <main>
      <AutomotiveSoftwareDevelopmentPage config={config} />
    </main>
  )
}
