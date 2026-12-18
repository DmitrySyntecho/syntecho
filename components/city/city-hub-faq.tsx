import { Reveal } from '@/components/redesign/motion'
import { FaqList } from '@/components/redesign/kit/faq'

export interface CityHubFaq {
  question: string
  answer: string
}

export function CityHubFaqSection({ title, faqs }: { title: string; faqs: CityHubFaq[] }) {
  return (
    <section className="rd rd-white py-24 md:py-28">
      <div className="rd-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal from="left" className="flex flex-col gap-5 lg:sticky lg:top-32 lg:self-start">
          <span className="rd-kicker">
            <span className="rd-shard" aria-hidden="true" />
            FAQ
          </span>
          <h2 className="rd-h2">{title}</h2>
        </Reveal>
        <FaqList items={faqs.map((f) => ({ q: f.question, a: f.answer }))} />
      </div>
    </section>
  )
}
