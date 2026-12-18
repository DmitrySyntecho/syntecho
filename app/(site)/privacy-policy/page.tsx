import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Prose } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  openGraph: {
    title: 'Privacy Policy | Syntecho',
    description: "Read Syntecho's privacy policy to understand how we collect, use, and protect your data.",
    url: '/privacy-policy',
    siteName: 'Syntecho',
    type: 'website',
    images: ogImage('Privacy Policy | Syntecho', '/privacy-policy'),
  },
  title: 'Privacy Policy | Syntecho',
  description: "Read Syntecho's privacy policy to understand how we collect, use, and protect your data.",
  robots: { index: true, follow: true },
  alternates: { canonical: '/privacy-policy' },
}

export default function PrivacyPolicyPage() {
  return (
    <main>
      <PageHero kicker="Legal" title="Privacy Policy" description="Last updated: March 2025" />
      <Prose
        aside={
          <nav aria-label="On this page" className="sticky top-32 flex flex-col gap-4">
            <span className="rd-kicker">
              <span className="rd-shard" aria-hidden="true" />
              On this page
            </span>
            <ol className="flex flex-col text-[14px] leading-snug" style={{ color: 'var(--rd-text-2)' }}>
              <li>
                <a href="#introduction" className="block py-1.5 transition-colors hover:text-[color:var(--rd-accent)]">
                  1. Introduction
                </a>
              </li>
              <li>
                <a href="#information-we-collect" className="block py-1.5 transition-colors hover:text-[color:var(--rd-accent)]">
                  2. Information We Collect
                </a>
              </li>
              <li>
                <a href="#how-we-use-your-information" className="block py-1.5 transition-colors hover:text-[color:var(--rd-accent)]">
                  3. How We Use Your Information
                </a>
              </li>
              <li>
                <a href="#information-sharing" className="block py-1.5 transition-colors hover:text-[color:var(--rd-accent)]">
                  4. Information Sharing
                </a>
              </li>
              <li>
                <a href="#cookies-and-tracking" className="block py-1.5 transition-colors hover:text-[color:var(--rd-accent)]">
                  5. Cookies and Tracking
                </a>
              </li>
              <li>
                <a href="#data-retention" className="block py-1.5 transition-colors hover:text-[color:var(--rd-accent)]">
                  6. Data Retention
                </a>
              </li>
              <li>
                <a href="#your-rights" className="block py-1.5 transition-colors hover:text-[color:var(--rd-accent)]">
                  7. Your Rights
                </a>
              </li>
              <li>
                <a href="#security" className="block py-1.5 transition-colors hover:text-[color:var(--rd-accent)]">
                  8. Security
                </a>
              </li>
              <li>
                <a href="#third-party-links" className="block py-1.5 transition-colors hover:text-[color:var(--rd-accent)]">
                  9. Third-Party Links
                </a>
              </li>
              <li>
                <a href="#changes-to-this-policy" className="block py-1.5 transition-colors hover:text-[color:var(--rd-accent)]">
                  10. Changes to This Policy
                </a>
              </li>
              <li>
                <a href="#contact-us" className="block py-1.5 transition-colors hover:text-[color:var(--rd-accent)]">
                  11. Contact Us
                </a>
              </li>
            </ol>
          </nav>
        }
      >
        {/* .rd-prose p resets margins, so the flow spacing is set here */}
        <div className="[&>*+*]:!mt-[1.1em] [&>*+h2]:!mt-[2.2em] [&>h2+*]:!mt-[0.6em]">
          <h2 id="introduction" style={{ marginTop: 0 }}>1. Introduction</h2>
          <p>
            Syntecho ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website at syntecho.com or engage with our services.
          </p>
          <p>
            By using our website or services, you agree to the collection and use of information in accordance with this policy.
          </p>
          <h2 id="information-we-collect">2. Information We Collect</h2>
          <p>We may collect the following types of information:</p>
          <ul>
            <li><strong>Contact Information:</strong> Name, email address, phone number, and company name when you submit a form, request a consultation, or use our cost estimator.</li>
            <li><strong>Project Information:</strong> Details about your software project, business size, industry, and technical requirements you voluntarily provide.</li>
            <li><strong>Usage Data:</strong> Information about how you interact with our website, including pages visited, time spent, and referring URLs.</li>
            <li><strong>Device Data:</strong> IP address, browser type, operating system, and other technical identifiers.</li>
            <li><strong>Communications:</strong> Records of correspondence if you contact us by email or through our website forms.</li>
          </ul>
          <h2 id="how-we-use-your-information">3. How We Use Your Information</h2>
          <p>We use the information we collect to:</p>
          <ul>
            <li>Respond to your inquiries and provide requested services</li>
            <li>Schedule and conduct consultations about your software project</li>
            <li>Send you information relevant to your project inquiry</li>
            <li>Improve our website and service offerings</li>
            <li>Comply with legal obligations</li>
            <li>Prevent fraud and ensure website security</li>
          </ul>
          <p>
            We do not sell, rent, or trade your personal information to third parties for their marketing purposes.
          </p>
          <h2 id="information-sharing">4. Information Sharing</h2>
          <p>We may share your information only in the following circumstances:</p>
          <ul>
            <li><strong>Service Providers:</strong> With trusted third-party vendors who assist in operating our website and delivering services (e.g., CRM, email, scheduling tools), under strict confidentiality agreements.</li>
            <li><strong>Legal Requirements:</strong> When required by law, court order, or governmental authority.</li>
            <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets, with prior notice to you.</li>
            <li><strong>With Your Consent:</strong> For any other purpose with your explicit consent.</li>
          </ul>
          <h2 id="cookies-and-tracking">5. Cookies and Tracking</h2>
          <p>
            We use cookies and similar tracking technologies to analyze website traffic, understand user behavior, and improve our site. You can control cookie settings through your browser. Disabling cookies may affect some website functionality.
          </p>
          <h2 id="data-retention">6. Data Retention</h2>
          <p>
            We retain your personal information for as long as necessary to fulfill the purposes described in this policy, unless a longer retention period is required by law. When data is no longer needed, we securely delete or anonymize it.
          </p>
          <h2 id="your-rights">7. Your Rights</h2>
          <p>Depending on your location, you may have the right to:</p>
          <ul>
            <li>Access the personal information we hold about you</li>
            <li>Request correction of inaccurate data</li>
            <li>Request deletion of your data</li>
            <li>Opt out of marketing communications</li>
            <li>Data portability</li>
          </ul>
          <p>
            To exercise any of these rights, contact us at <a href="mailto:privacy@syntecho.com">privacy@syntecho.com</a>.
          </p>
          <h2 id="security">8. Security</h2>
          <p>
            We implement industry-standard security measures to protect your information, including SSL encryption, access controls, and secure data storage. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
          </p>
          <h2 id="third-party-links">9. Third-Party Links</h2>
          <p>
            Our website may contain links to third-party websites. We are not responsible for the privacy practices of those sites and encourage you to review their privacy policies.
          </p>
          <h2 id="changes-to-this-policy">10. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy periodically. We will notify you of material changes by updating the "Last updated" date at the top of this page. Continued use of our website after changes constitutes acceptance of the updated policy.
          </p>
          <h2 id="contact-us">11. Contact Us</h2>
          <p>
            If you have questions or concerns about this Privacy Policy, please contact us:
          </p>
          <div className="rounded-[16px] p-6" style={{ background: 'var(--rd-paper)', boxShadow: '0 0 0 1px var(--rd-line) inset' }}>
            <p><strong>Syntecho</strong></p>
            <p>West Palm Beach, Florida</p>
            <p><a href="mailto:privacy@syntecho.com">privacy@syntecho.com</a></p>
            <p><a href="https://syntecho.com">syntecho.com</a></p>
          </div>
        </div>
        <nav aria-label="Legal" className="!mt-16 flex flex-wrap gap-6 border-t pt-8 text-[14px]" style={{ borderColor: 'var(--rd-line)' }}>
          <Link href="/">Home</Link>
          <Link href="/terms-of-service">Terms of Service</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </Prose>
    </main>
  )
}
