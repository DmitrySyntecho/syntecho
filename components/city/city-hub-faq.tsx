import { FadeIn } from '@/components/fade-in'
import { ServiceFAQ } from '@/components/service-faq'

export interface CityHubFaq {
  question: string
  answer: string
}

export function CityHubFaqSection({ title, faqs }: { title: string; faqs: CityHubFaq[] }) {
  return (
    <section className="border-t border-border/30 py-20">
      <div className="mx-auto max-w-4xl px-6">
        <FadeIn className="text-center">
          <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">FAQ</span>
          <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">{title}</h2>
        </FadeIn>

        <ServiceFAQ faqs={faqs} />
      </div>
    </section>
  )
}
