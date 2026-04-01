"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/fade-in";
import { DecorativeBgDark } from "@/components/decorative-bg-dark";

/* Two rows of integration icons - center prominent, edges fading */
const row1 = [
  { name: "Salesforce", abbr: "Sf", color: "#00A1E0" },
  { name: "HubSpot", abbr: "Hs", color: "#FF7A59" },
  { name: "Stripe", abbr: "St", color: "#635BFF" },
  { name: "Slack", abbr: "Sl", color: "#4A154B" },
  { name: "Zapier", abbr: "Zp", color: "#FF4A00" },
  { name: "PostgreSQL", abbr: "Pg", color: "#336791" },
  { name: "Odoo", abbr: "Od", color: "#714B67" },
  { name: "QuickBooks", abbr: "QB", color: "#2CA01C" },
  { name: "AWS", abbr: "Aw", color: "#FF9900" },
  { name: "OpenAI", abbr: "AI", color: "#10A37F" },
  { name: "Twilio", abbr: "Tw", color: "#F22F46" },
  { name: "GHL", abbr: "GH", color: "#4C84FF" },
  { name: "Make", abbr: "Mk", color: "#6D00CC" },
  { name: "Vercel", abbr: "Vc", color: "#EEEEEE" },
];

const row2 = [
  { name: "Xero", abbr: "Xe", color: "#13B5EA" },
  { name: "Shopify", abbr: "Sh", color: "#96BF48" },
  { name: "WordPress", abbr: "Wp", color: "#21759B" },
  { name: "CallRail", abbr: "CR", color: "#0077B5" },
  { name: "Google", abbr: "Go", color: "#4285F4" },
  { name: "Notion", abbr: "No", color: "#FFFFFF" },
  { name: "Airtable", abbr: "At", color: "#18BFFF" },
  { name: "Monday", abbr: "Mn", color: "#FF3D57" },
  { name: "Jira", abbr: "Jr", color: "#0052CC" },
  { name: "GitHub", abbr: "Gh", color: "#EEEEEE" },
  { name: "Azure", abbr: "Az", color: "#0089D6" },
  { name: "Mailchimp", abbr: "Mc", color: "#FFE01B" },
  { name: "SendGrid", abbr: "Sg", color: "#1A82E2" },
  { name: "Cloudflare", abbr: "Cf", color: "#F38020" },
];

function IconTile({ name, abbr, color, faded }: { name: string; abbr: string; color: string; faded: boolean }) {
  return (
    <div
      className="group relative flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl border border-border/30 bg-card/60 backdrop-blur-sm transition-all duration-300 hover:border-primary/40 hover:bg-card/90 sm:h-16 sm:w-16"
      style={{ opacity: faded ? 0.35 : 1 }}
      title={name}
    >
      <span
        className="text-sm font-bold sm:text-base"
        style={{ color }}
      >
        {abbr}
      </span>
      {/* Tooltip */}
      <span className="pointer-events-none absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-card px-2 py-0.5 text-[9px] font-medium text-foreground/60 opacity-0 transition-opacity group-hover:opacity-100">
        {name}
      </span>
    </div>
  );
}

function IconRow({ icons }: { icons: typeof row1 }) {
  const total = icons.length;
  const center = (total - 1) / 2;

  return (
    <div className="flex items-center justify-center gap-2 sm:gap-3">
      {icons.map((icon, i) => {
        const dist = Math.abs(i - center);
        const faded = dist > center * 0.55;
        return <IconTile key={icon.name} {...icon} faded={faded} />;
      })}
    </div>
  );
}

export function IntegrationsSection() {
  return (
    <section className="relative overflow-hidden py-20">
      <DecorativeBgDark variant="automation" opacity={0.4} />
      {/* Radial spotlight background */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 60% 50% at 50% 50%, oklch(0.58 0.23 290 / 0.12) 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        <FadeIn>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold text-foreground md:text-3xl lg:text-4xl text-balance">
              Connect your systems.{" "}
              <span className="gradient-text">Centralize your data.</span>{" "}
              Automate decisions.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-foreground/50 md:text-base">
              We integrate and build secure connections between ERP, CRM, finance,
              marketing, and internal tools -- so data flows automatically and AI
              can work on top of it.
            </p>
          </div>
        </FadeIn>

        {/* Icon Grid - 2 rows, center prominent, edges faded */}
        <FadeIn delay={200}>
          <div className="mt-12 space-y-3 overflow-hidden sm:space-y-4">
            <IconRow icons={row1} />
            <IconRow icons={row2} />
          </div>
        </FadeIn>

        <FadeIn delay={400}>
          <div className="mt-10 text-center">
            <Link
              href="/tools/ai-readiness-assessment"
              className="group inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30"
            >
              Get an Integration Assessment
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
