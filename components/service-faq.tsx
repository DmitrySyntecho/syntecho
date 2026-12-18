import { FaqList } from '@/components/redesign/kit/faq'

/** FAQ list (kept for existing callers): same accordion as the rest of the site. */
export function ServiceFAQ({ faqs }: { faqs: { question: string; answer: string }[] }) {
  return (
    <div className="rd mt-10">
      <FaqList items={faqs.map((f) => ({ q: f.question, a: f.answer }))} />
    </div>
  )
}
