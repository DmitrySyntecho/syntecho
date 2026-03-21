"use client";

import { FadeIn } from "@/components/fade-in";
import { CheckCircle2 } from "lucide-react";

const reasons = [
  "You're managing operations across multiple disconnected tools",
  "Your team is doing repetitive manual work",
  "You need automation across departments",
  "Off-the-shelf tools don't match your workflow",
  "You're scaling and current systems are breaking",
];

export function WhenCustomSoftwareSection() {
  return (
    <section className="relative py-16 px-6 md:py-20 lg:py-24">
      <div className="mx-auto max-w-4xl">
        <FadeIn>
          <h2 className="text-3xl font-bold leading-tight text-foreground md:text-4xl">
            When Custom Software Is the Right Move
          </h2>
        </FadeIn>

        <FadeIn delay={100}>
          <p className="mt-6 text-lg text-foreground/70">
            Most companies don't need more tools — they need better systems.
          </p>
          <p className="mt-4 text-base text-foreground/70 leading-relaxed">
            Custom software makes sense when:
          </p>
        </FadeIn>

        <FadeIn delay={200}>
          <ul className="mt-8 space-y-4">
            {reasons.map((reason, index) => (
              <li key={index} className="flex gap-4 items-start">
                <div className="flex-shrink-0 pt-0.5">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                </div>
                <span className="text-base text-foreground/80">{reason}</span>
              </li>
            ))}
          </ul>
        </FadeIn>

        <FadeIn delay={300}>
          <p className="mt-12 text-base text-foreground/70 leading-relaxed font-medium">
            If your business depends on operations, not just marketing — custom software becomes a competitive advantage.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
