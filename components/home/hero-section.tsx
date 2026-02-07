import Link from "next/link";
import { Search, ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/fade-in";

const platforms = [
  "HubSpot",
  "Salesforce",
  "Stripe",
  "QuickBooks",
  "AWS",
  "Cloudflare",
  "WordPress",
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 lg:pt-44 lg:pb-32">
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="grid-pattern absolute inset-0" />
        <div className="absolute top-20 left-1/4 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-primary/20 blur-[160px]" />
        <div className="absolute right-1/4 bottom-10 h-[400px] w-[400px] translate-x-1/2 rounded-full bg-accent/12 blur-[140px]" />
        <div className="vignette absolute inset-0" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 text-center">
        <FadeIn>
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5">
            <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
            <span className="text-sm font-medium text-primary">
              Full-Cycle Software Development
            </span>
          </div>
        </FadeIn>

        <FadeIn delay={100}>
          <h1 className="mx-auto max-w-5xl text-balance text-4xl font-bold leading-[1.1] tracking-tight md:text-5xl lg:text-6xl xl:text-7xl">
            <span className="text-foreground">
              Software Development for Businesses That Need Their Systems to{" "}
            </span>
            <span className="gradient-text">Actually Work</span>
          </h1>
        </FadeIn>

        <FadeIn delay={200}>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
            We design and build custom software, websites, and integrations that
            connect your CRM, payments, accounting, and operations into one
            reliable, secure system.
          </p>
        </FadeIn>

        <FadeIn delay={250}>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground/70">
            Most growing businesses don&apos;t need more tools — they need their
            existing systems to work together. We help companies eliminate manual
            work, fix broken integrations, handle traffic spikes, and build
            infrastructure that scales.
          </p>
        </FadeIn>

        <FadeIn delay={300}>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="#qualify"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent/80 px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30"
            >
              <Search className="h-4 w-4" />
              Get a Free System Review
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="#process"
              className="inline-flex items-center gap-2 rounded-xl border border-border px-7 py-3.5 text-sm font-semibold text-foreground transition-all hover:border-primary/50 hover:bg-secondary"
            >
              See How We Work
            </Link>
          </div>
        </FadeIn>

        <FadeIn delay={400}>
          <div className="mt-20">
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Trusted Platforms We Integrate
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 md:gap-x-12">
              {platforms.map((platform) => (
                <span
                  key={platform}
                  className="text-sm font-medium text-muted-foreground/50 transition-colors hover:text-muted-foreground"
                >
                  {platform}
                </span>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
