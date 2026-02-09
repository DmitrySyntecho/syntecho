"use client";

import { useState } from "react";
import { ArrowRight, ArrowLeft, CalendarDays, Check } from "lucide-react";
import { FadeIn } from "@/components/fade-in";
import { DecorativeBg } from "@/components/decorative-bg";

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
    <section className="section-light relative py-24" id="qualify">
      <DecorativeBg variant="chat" opacity={0.35} />
      <div className="relative mx-auto max-w-2xl px-6">
        <FadeIn>
          <div className="text-center">
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Free Assessment
            </span>
            <h2 className="mt-4 text-balance text-3xl font-bold md:text-4xl" style={{ color: 'oklch(0.15 0.02 285)' }}>
              Get a Free Systems Assessment
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed" style={{ color: 'oklch(0.4 0.02 285)' }}>
              Tell us about your current setup and we&apos;ll identify what&apos;s broken,
              what&apos;s costing you, and what to fix first.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={150}>
          <div className="mt-12 rounded-2xl border p-8" style={{ backgroundColor: 'oklch(1 0 0)', borderColor: 'oklch(0.9 0.01 285)' }}>
            {/* Progress */}
            {step < 7 && (
              <div className="mb-8">
                <div className="mb-2 flex items-center justify-between text-xs" style={{ color: 'oklch(0.5 0.02 285)' }}>
                  <span>
                    Step {step} of {TOTAL_STEPS - 1}
                  </span>
                  <span>
                    {Math.round(((step) / (TOTAL_STEPS - 1)) * 100)}%
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full" style={{ backgroundColor: 'oklch(0.93 0.01 285)' }}>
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
                <h3 className="mb-6 text-lg font-semibold" style={{ color: 'oklch(0.15 0.02 285)' }}>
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
                          ? "border-primary bg-primary/10 text-primary"
                          : "hover:border-primary/40"
                      }`}
                      style={intent === option ? undefined : { borderColor: 'oklch(0.88 0.01 285)', color: 'oklch(0.25 0.02 285)', backgroundColor: 'oklch(0.97 0.005 285)' }}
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
                <h3 className="mb-2 text-lg font-semibold" style={{ color: 'oklch(0.15 0.02 285)' }}>
                  Which systems are part of your setup today?
                </h3>
                <p className="mb-6 text-sm" style={{ color: 'oklch(0.45 0.02 285)' }}>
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
                          ? "border-primary bg-primary/10 text-primary"
                          : "hover:border-primary/40"
                      }`}
                      style={stack.includes(option) ? undefined : { borderColor: 'oklch(0.88 0.01 285)', color: 'oklch(0.25 0.02 285)', backgroundColor: 'oklch(0.97 0.005 285)' }}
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
                <h3 className="mb-6 text-lg font-semibold" style={{ color: 'oklch(0.15 0.02 285)' }}>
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
                          ? "border-primary bg-primary/10 text-primary"
                          : "hover:border-primary/40"
                      }`}
                      style={problem === option ? undefined : { borderColor: 'oklch(0.88 0.01 285)', color: 'oklch(0.25 0.02 285)', backgroundColor: 'oklch(0.97 0.005 285)' }}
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
                <h3 className="mb-6 text-lg font-semibold" style={{ color: 'oklch(0.15 0.02 285)' }}>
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
                          ? "border-primary bg-primary/10 text-primary"
                          : "hover:border-primary/40"
                      }`}
                      style={stage === option ? undefined : { borderColor: 'oklch(0.88 0.01 285)', color: 'oklch(0.25 0.02 285)', backgroundColor: 'oklch(0.97 0.005 285)' }}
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
                <h3 className="mb-6 text-lg font-semibold" style={{ color: 'oklch(0.15 0.02 285)' }}>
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
                          ? "border-primary bg-primary/10 text-primary"
                          : "hover:border-primary/40"
                      }`}
                      style={timeline === option ? undefined : { borderColor: 'oklch(0.88 0.01 285)', color: 'oklch(0.25 0.02 285)', backgroundColor: 'oklch(0.97 0.005 285)' }}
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
                <h3 className="mb-2 text-lg font-semibold" style={{ color: 'oklch(0.15 0.02 285)' }}>
                  Let&apos;s review your setup and recommend next steps
                </h3>
                <p className="mb-6 text-sm" style={{ color: 'oklch(0.45 0.02 285)' }}>
                  Fill in your details and we&apos;ll follow up with a plan.
                </p>
                <div className="flex flex-col gap-4">
                  <div>
                    <label
                      htmlFor="q-name"
                      className="mb-2 block text-sm font-medium"
                      style={{ color: 'oklch(0.2 0.02 285)' }}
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
                      className="w-full rounded-xl border px-4 py-3 text-sm transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      style={{ backgroundColor: 'oklch(0.97 0.005 285)', borderColor: 'oklch(0.88 0.01 285)', color: 'oklch(0.15 0.02 285)' }}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="q-email"
                      className="mb-2 block text-sm font-medium"
                      style={{ color: 'oklch(0.2 0.02 285)' }}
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
                      className="w-full rounded-xl border px-4 py-3 text-sm transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      style={{ backgroundColor: 'oklch(0.97 0.005 285)', borderColor: 'oklch(0.88 0.01 285)', color: 'oklch(0.15 0.02 285)' }}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="q-phone"
                      className="mb-2 block text-sm font-medium"
                      style={{ color: 'oklch(0.2 0.02 285)' }}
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
                      className="w-full rounded-xl border px-4 py-3 text-sm transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      style={{ backgroundColor: 'oklch(0.97 0.005 285)', borderColor: 'oklch(0.88 0.01 285)', color: 'oklch(0.15 0.02 285)' }}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="q-company"
                      className="mb-2 block text-sm font-medium"
                      style={{ color: 'oklch(0.2 0.02 285)' }}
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
                      className="w-full rounded-xl border px-4 py-3 text-sm transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      style={{ backgroundColor: 'oklch(0.97 0.005 285)', borderColor: 'oklch(0.88 0.01 285)', color: 'oklch(0.15 0.02 285)' }}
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
                <h3 className="mb-3 text-xl font-semibold" style={{ color: 'oklch(0.15 0.02 285)' }}>
                  Thanks — your information is saved.
                </h3>
                <p className="mx-auto mb-8 max-w-md text-pretty leading-relaxed" style={{ color: 'oklch(0.4 0.02 285)' }}>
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
                    className="inline-flex items-center gap-1.5 rounded-xl border px-5 py-2.5 text-sm font-medium transition-all hover:border-primary/50"
                    style={{ borderColor: 'oklch(0.88 0.01 285)', color: 'oklch(0.2 0.02 285)' }}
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
