"use client";

import { useState } from "react";
import { ArrowRight, ArrowLeft, CalendarDays, Check } from "lucide-react";
import { FadeIn } from "@/components/fade-in";

const TOTAL_STEPS = 7;

const step1Options = [
  "CRM setup or integration (HubSpot, Salesforce, Odoo)",
  "Website or web application development",
  "Payments, subscriptions, or Stripe setup",
  "Accounting or QuickBooks integration",
  "Automation or API integrations",
  "Performance, security, or scaling issues",
  "Not sure — need help figuring it out",
];

const step2Options = [
  "HubSpot",
  "Salesforce",
  "Stripe",
  "QuickBooks",
  "WordPress / Webflow",
  "Custom software",
  "Other / Not sure",
];

const step3Options = [
  "Systems don't talk to each other",
  "Too much manual work",
  "Data is duplicated or inaccurate",
  "Website breaks under traffic",
  "Security or reliability concerns",
  "We're scaling and need better infrastructure",
];

const step4Options = [
  "Solo founder / small team",
  "Growing business",
  "Established company with internal team",
];

const step5Options = [
  "ASAP",
  "In the next 1-2 months",
  "Just researching",
];

export function CTASection() {
  const [step, setStep] = useState(1);
  const [intent, setIntent] = useState("");
  const [stack, setStack] = useState<string[]>([]);
  const [problem, setProblem] = useState("");
  const [stage, setStage] = useState("");
  const [timeline, setTimeline] = useState("");
  const [contact, setContact] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
  });

  const toggleStack = (item: string) => {
    setStack((prev) =>
      prev.includes(item) ? prev.filter((s) => s !== item) : [...prev, item]
    );
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return intent !== "";
      case 2:
        return stack.length > 0;
      case 3:
        return problem !== "";
      case 4:
        return stage !== "";
      case 5:
        return timeline !== "";
      case 6:
        return (
          contact.name.trim() !== "" &&
          contact.email.trim() !== "" &&
          contact.company.trim() !== ""
        );
      default:
        return true;
    }
  };

  const next = () => {
    if (step < TOTAL_STEPS && canProceed()) setStep(step + 1);
  };

  const back = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = () => {
    // In production, send data to HubSpot/API then redirect to Calendly
    setStep(7);
  };

  return (
    <section className="relative py-24" id="qualify">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-2xl px-6">
        <FadeIn>
          <div className="text-center">
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Get Started
            </span>
            <h2 className="mt-4 text-balance text-3xl font-bold text-foreground md:text-4xl">
              Get a Free System Review
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-muted-foreground">
              Answer a few quick questions and we&apos;ll recommend next steps
              for your business.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={150}>
          <div className="mt-12 rounded-2xl border border-border/50 bg-card p-8">
            {/* Progress */}
            {step < 7 && (
              <div className="mb-8">
                <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
                  <span>
                    Step {step} of {TOTAL_STEPS - 1}
                  </span>
                  <span>
                    {Math.round(((step) / (TOTAL_STEPS - 1)) * 100)}%
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-secondary">
                  <div
                    className="h-1.5 rounded-full bg-gradient-to-r from-primary to-accent/80 transition-all duration-500 ease-out"
                    style={{
                      width: `${((step) / (TOTAL_STEPS - 1)) * 100}%`,
                    }}
                  />
                </div>
              </div>
            )}

            {/* Step 1 - Intent */}
            {step === 1 && (
              <div>
                <h3 className="mb-6 text-lg font-semibold text-foreground">
                  What do you need help with right now?
                </h3>
                <div className="flex flex-col gap-3">
                  {step1Options.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setIntent(option)}
                      className={`rounded-xl border px-5 py-3.5 text-left text-sm font-medium transition-all ${
                        intent === option
                          ? "border-primary bg-primary/15 text-primary"
                          : "border-border bg-secondary text-secondary-foreground hover:border-primary/40"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2 - Current Stack (multi-select) */}
            {step === 2 && (
              <div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">
                  Which systems are part of your setup today?
                </h3>
                <p className="mb-6 text-sm text-muted-foreground">
                  Select all that apply.
                </p>
                <div className="flex flex-wrap gap-3">
                  {step2Options.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => toggleStack(option)}
                      className={`inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-medium transition-all ${
                        stack.includes(option)
                          ? "border-primary bg-primary/15 text-primary"
                          : "border-border bg-secondary text-secondary-foreground hover:border-primary/40"
                      }`}
                    >
                      {stack.includes(option) && (
                        <Check className="h-3.5 w-3.5" />
                      )}
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3 - Core Problem */}
            {step === 3 && (
              <div>
                <h3 className="mb-6 text-lg font-semibold text-foreground">
                  What&apos;s the biggest issue you&apos;re facing?
                </h3>
                <div className="flex flex-col gap-3">
                  {step3Options.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setProblem(option)}
                      className={`rounded-xl border px-5 py-3.5 text-left text-sm font-medium transition-all ${
                        problem === option
                          ? "border-primary bg-primary/15 text-primary"
                          : "border-border bg-secondary text-secondary-foreground hover:border-primary/40"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 4 - Company Stage */}
            {step === 4 && (
              <div>
                <h3 className="mb-6 text-lg font-semibold text-foreground">
                  Which best describes your company?
                </h3>
                <div className="flex flex-col gap-3">
                  {step4Options.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setStage(option)}
                      className={`rounded-xl border px-5 py-3.5 text-left text-sm font-medium transition-all ${
                        stage === option
                          ? "border-primary bg-primary/15 text-primary"
                          : "border-border bg-secondary text-secondary-foreground hover:border-primary/40"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 5 - Timeline */}
            {step === 5 && (
              <div>
                <h3 className="mb-6 text-lg font-semibold text-foreground">
                  When are you looking to move forward?
                </h3>
                <div className="flex flex-col gap-3">
                  {step5Options.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setTimeline(option)}
                      className={`rounded-xl border px-5 py-3.5 text-left text-sm font-medium transition-all ${
                        timeline === option
                          ? "border-primary bg-primary/15 text-primary"
                          : "border-border bg-secondary text-secondary-foreground hover:border-primary/40"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 6 - Contact Info */}
            {step === 6 && (
              <div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">
                  Let&apos;s review your setup and recommend next steps
                </h3>
                <p className="mb-6 text-sm text-muted-foreground">
                  Fill in your details and we&apos;ll follow up with a plan.
                </p>
                <div className="flex flex-col gap-4">
                  <div>
                    <label
                      htmlFor="q-name"
                      className="mb-2 block text-sm font-medium text-foreground"
                    >
                      Full Name *
                    </label>
                    <input
                      id="q-name"
                      type="text"
                      value={contact.name}
                      onChange={(e) =>
                        setContact({ ...contact, name: e.target.value })
                      }
                      placeholder="Jane Smith"
                      className="w-full rounded-xl border border-border bg-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="q-email"
                      className="mb-2 block text-sm font-medium text-foreground"
                    >
                      Email *
                    </label>
                    <input
                      id="q-email"
                      type="email"
                      value={contact.email}
                      onChange={(e) =>
                        setContact({ ...contact, email: e.target.value })
                      }
                      placeholder="jane@company.com"
                      className="w-full rounded-xl border border-border bg-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="q-phone"
                      className="mb-2 block text-sm font-medium text-foreground"
                    >
                      Phone
                    </label>
                    <input
                      id="q-phone"
                      type="tel"
                      value={contact.phone}
                      onChange={(e) =>
                        setContact({ ...contact, phone: e.target.value })
                      }
                      placeholder="+1 (555) 000-0000"
                      className="w-full rounded-xl border border-border bg-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="q-company"
                      className="mb-2 block text-sm font-medium text-foreground"
                    >
                      Company Name *
                    </label>
                    <input
                      id="q-company"
                      type="text"
                      value={contact.company}
                      onChange={(e) =>
                        setContact({ ...contact, company: e.target.value })
                      }
                      placeholder="Acme Inc."
                      className="w-full rounded-xl border border-border bg-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 7 - Thank You / Calendly Handoff */}
            {step === 7 && (
              <div className="py-8 text-center">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/20">
                  <CalendarDays className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mb-3 text-xl font-semibold text-foreground">
                  Thanks — your information is saved.
                </h3>
                <p className="mx-auto mb-8 max-w-md text-pretty leading-relaxed text-muted-foreground">
                  Choose a time below and we&apos;ll review your systems before
                  the call.
                </p>
                <a
                  href="https://calendly.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent/80 px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30"
                >
                  <CalendarDays className="h-4 w-4" />
                  Schedule My Review
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
              </div>
            )}

            {/* Navigation Buttons */}
            {step < 7 && (
              <div className="mt-8 flex items-center justify-between">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={back}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-all hover:border-primary/50 hover:bg-secondary"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Back
                  </button>
                ) : (
                  <div />
                )}

                {step < 6 ? (
                  <button
                    type="button"
                    onClick={next}
                    disabled={!canProceed()}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-primary to-accent/80 px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30 disabled:opacity-40 disabled:shadow-none"
                  >
                    Next
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={!canProceed()}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-primary to-accent/80 px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30 disabled:opacity-40 disabled:shadow-none"
                  >
                    <CalendarDays className="h-3.5 w-3.5" />
                    Schedule My Review
                  </button>
                )}
              </div>
            )}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
