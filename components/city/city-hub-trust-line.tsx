import { FadeIn } from '@/components/fade-in'

export function CityHubTrustLine({ text }: { text: string }) {
  return (
    <section className="border-t border-border/30 py-12">
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn className="rounded-2xl border border-border/50 bg-secondary/30 p-8 lg:p-10">
          <div className="grid gap-6 lg:grid-cols-[0.6fr_1.4fr] lg:items-start">
            <div>
              <div className="mt-3 flex items-end gap-2">
                <span className="text-4xl font-bold text-foreground">4.9</span>
                <span className="pb-1 text-sm text-muted-foreground">client-rated delivery quality</span>
              </div>
            </div>
            <p className="text-base leading-relaxed text-muted-foreground">{text}</p>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
