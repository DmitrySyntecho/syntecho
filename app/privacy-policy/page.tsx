import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Privacy Policy | Syntecho',
  description: 'Read the Syntecho Privacy Policy to understand how we collect, use, and protect your personal data and information.',
  robots: { index: true, follow: true },
  alternates: { canonical: 'https://syntecho.com/privacy-policy' },
}

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-background py-24 px-4 md:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary mb-4">Legal</p>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Privacy Policy</h1>
          <p className="text-foreground/60 text-sm">Last updated: March 2025</p>
        </div>

        {/* Content */}
        <div className="prose prose-sm max-w-none space-y-10 text-foreground/80 leading-relaxed">

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">1. Introduction</h2>
            <p>
              Syntecho ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website at syntecho.com or engage with our services.
            </p>
            <p className="mt-3">
              By using our website or services, you agree to the collection and use of information in accordance with this policy.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">2. Information We Collect</h2>
            <p className="mb-3">We may collect the following types of information:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong className="text-foreground">Contact Information:</strong> Name, email address, phone number, and company name when you submit a form, request a consultation, or use our cost estimator.</li>
              <li><strong className="text-foreground">Project Information:</strong> Details about your software project, business size, industry, and technical requirements you voluntarily provide.</li>
              <li><strong className="text-foreground">Usage Data:</strong> Information about how you interact with our website, including pages visited, time spent, and referring URLs.</li>
              <li><strong className="text-foreground">Device Data:</strong> IP address, browser type, operating system, and other technical identifiers.</li>
              <li><strong className="text-foreground">Communications:</strong> Records of correspondence if you contact us by email or through our website forms.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">3. How We Use Your Information</h2>
            <p className="mb-3">We use the information we collect to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Respond to your inquiries and provide requested services</li>
              <li>Schedule and conduct consultations about your software project</li>
              <li>Send you information relevant to your project inquiry</li>
              <li>Improve our website and service offerings</li>
              <li>Comply with legal obligations</li>
              <li>Prevent fraud and ensure website security</li>
            </ul>
            <p className="mt-3">
              We do not sell, rent, or trade your personal information to third parties for their marketing purposes.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">4. Information Sharing</h2>
            <p className="mb-3">We may share your information only in the following circumstances:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong className="text-foreground">Service Providers:</strong> With trusted third-party vendors who assist in operating our website and delivering services (e.g., CRM, email, scheduling tools), under strict confidentiality agreements.</li>
              <li><strong className="text-foreground">Legal Requirements:</strong> When required by law, court order, or governmental authority.</li>
              <li><strong className="text-foreground">Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets, with prior notice to you.</li>
              <li><strong className="text-foreground">With Your Consent:</strong> For any other purpose with your explicit consent.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">5. Cookies and Tracking</h2>
            <p>
              We use cookies and similar tracking technologies to analyze website traffic, understand user behavior, and improve our site. You can control cookie settings through your browser. Disabling cookies may affect some website functionality.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">6. Data Retention</h2>
            <p>
              We retain your personal information for as long as necessary to fulfill the purposes described in this policy, unless a longer retention period is required by law. When data is no longer needed, we securely delete or anonymize it.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">7. Your Rights</h2>
            <p className="mb-3">Depending on your location, you may have the right to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Access the personal information we hold about you</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your data</li>
              <li>Opt out of marketing communications</li>
              <li>Data portability</li>
            </ul>
            <p className="mt-3">
              To exercise any of these rights, contact us at <a href="mailto:privacy@syntecho.com" className="text-primary hover:underline">privacy@syntecho.com</a>.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">8. Security</h2>
            <p>
              We implement industry-standard security measures to protect your information, including SSL encryption, access controls, and secure data storage. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">9. Third-Party Links</h2>
            <p>
              Our website may contain links to third-party websites. We are not responsible for the privacy practices of those sites and encourage you to review their privacy policies.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">10. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy periodically. We will notify you of material changes by updating the "Last updated" date at the top of this page. Continued use of our website after changes constitutes acceptance of the updated policy.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">11. Contact Us</h2>
            <p>
              If you have questions or concerns about this Privacy Policy, please contact us:
            </p>
            <div className="mt-3 p-4 bg-muted/40 rounded-lg border border-border/50">
              <p className="font-semibold text-foreground">Syntecho</p>
              <p>West Palm Beach, Florida</p>
              <p><a href="mailto:privacy@syntecho.com" className="text-primary hover:underline">privacy@syntecho.com</a></p>
              <p><a href="https://syntecho.com" className="text-primary hover:underline">syntecho.com</a></p>
            </div>
          </section>

        </div>

        {/* Footer Nav */}
        <div className="mt-16 pt-8 border-t border-border/50 flex flex-wrap gap-6 text-sm text-foreground/50">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <Link href="/terms-of-service" className="hover:text-primary transition-colors">Terms of Service</Link>
          <Link href="/contact" className="hover:text-primary transition-colors">Contact</Link>
        </div>

      </div>
    </main>
  )
}
