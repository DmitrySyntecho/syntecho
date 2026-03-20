import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export function SolutionSection() {
  return (
    <section className="relative py-24 bg-gradient-to-b from-background to-background/95">
      <div className="mx-auto max-w-6xl px-6">
        <FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold leading-tight text-foreground text-balance">
                We Build the Systems That Run Your Business
              </h2>
              <p className="mt-6 text-lg text-foreground/70 font-medium">
                We don't sell software.
              </p>
              <p className="mt-4 text-base text-foreground/60 leading-relaxed">
                We design and implement the infrastructure behind your business — the systems that connect your operations, automate workflows, and give you full control.
              </p>
              <p className="mt-4 text-base text-foreground/60 leading-relaxed">
                That includes:
              </p>
              <ul className="mt-4 space-y-2 text-foreground/60">
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>Custom software tailored to your processes</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>AI automation to eliminate repetitive work</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>ERP systems to centralize operations</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>API integrations to connect everything</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>Dashboards for real-time visibility</span>
                </li>
              </ul>
              <p className="mt-6 text-base text-foreground/60 font-medium">
                Everything works together — as one system.
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
