import type { Metadata } from 'next'
import { AISoftwareCityPage } from '@/components/ai-software-development/ai-software-city-page'
import { aiSoftwareCityPages, getAICityMetadata } from '@/lib/ai-software-development-city'

const config = aiSoftwareCityPages['new-york']

export const metadata: Metadata = getAICityMetadata(config)

export default function AISoftwareDevelopmentNewYorkPage() {
  return <AISoftwareCityPage config={config} />
}
