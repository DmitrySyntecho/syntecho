import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export function NavigationHubSection() {
  return (
    <section className="py-20 border-t border-border/30">
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn>
          <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
            Get Started
          </span>
          <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">
            Explore by interest
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Whether you're looking for a specific service, exploring solutions for your industry, or
            researching best practices, we've got the resources you need.
          </p>
        </FadeIn>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* Services Hub */}
          <FadeIn delay={80}>
            <Link
              href="/services"
              className="group card-glow flex flex-col rounded-2xl border border-border/50 bg-card p-8 transition-all hover:border-primary/30 h-full"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 ring-1 ring-primary/20">
                <svg
                  className="h-6 w-6 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-foreground">Explore Services</h3>
              <p className="mt-2 flex-1 text-sm text-muted-foreground leading-relaxed">
                From custom software development to business systems engineering, find the right
                solution for your needs.
              </p>
              <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                View All Services <ArrowRight className="h-4 w-4" />
              </div>
            </Link>
          </FadeIn>

          {/* Industries */}
          <FadeIn delay={160}>
            <Link
              href="/industries"
              className="group card-glow flex flex-col rounded-2xl border border-border/50 bg-card p-8 transition-all hover:border-primary/30 h-full"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 ring-1 ring-primary/20">
                <svg
                  className="h-6 w-6 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4 0h1m-1 4h1m4 0h1m-1 4h1"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-foreground">By Industry</h3>
              <p className="mt-2 flex-1 text-sm text-muted-foreground leading-relaxed">
                See how we solve problems specific to healthcare, fintech, logistics, real estate,
                and insurance.
              </p>
              <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                Browse Industries <ArrowRight className="h-4 w-4" />
              </div>
            </Link>
          </FadeIn>

          {/* Resources */}
          <FadeIn delay={240}>
            <Link
              href="/resources"
              className="group card-glow flex flex-col rounded-2xl border border-border/50 bg-card p-8 transition-all hover:border-primary/30 h-full"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 ring-1 ring-primary/20">
                <svg
                  className="h-6 w-6 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6.253v13m0-13C6.5 6.253 2 10.998 2 17.25c0 5.25 4.5 9.999 10 9.999m0-13c5.5 0 10 4.745 10 9.999c0 5.25-4.5 9.999-10 9.999m0-13V6.253m9-4.5H3m0 0v4.5M3 2.253h18"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-foreground">Learn & Compare</h3>
              <p className="mt-2 flex-1 text-sm text-muted-foreground leading-relaxed">
                Read guides, comparisons, and best practices to make informed decisions about your
                software.
              </p>
              <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                Browse Resources <ArrowRight className="h-4 w-4" />
              </div>
            </Link>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
