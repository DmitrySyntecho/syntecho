import { ChevronDown } from 'lucide-react'

export function ServiceFAQ({ faqs }: { faqs: { question: string; answer: string }[] }) {
  return (
    <div className="mt-10 space-y-3">
      {faqs.map((faq, index) => (
        <details
          key={index}
          name="service-faq"
          className="group card-glow rounded-xl border border-border/50 bg-card"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between px-6 py-4 text-left">
            <span className="text-sm font-semibold text-foreground">{faq.question}</span>
            <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
          </summary>
          <div className="grid grid-rows-[0fr] transition-all duration-300 group-open:grid-rows-[1fr]">
            <div className="overflow-hidden">
              <p className="px-6 pb-4 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
            </div>
          </div>
        </details>
      ))}
    </div>
  )
}
