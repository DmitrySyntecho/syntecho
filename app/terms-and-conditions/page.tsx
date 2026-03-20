import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Terms and Conditions | Syntecho',
  description: 'Read the terms and conditions governing your use of Syntecho\'s website and services.',
  robots: { index: true, follow: true },
  alternates: { canonical: 'https://syntecho.com/terms-and-conditions' },
}

export default function TermsAndConditionsPage() {
  return (
    <main className="min-h-screen bg-background py-24 px-4 md:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary mb-4">Legal</p>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Terms and Conditions</h1>
          <p className="text-foreground/60 text-sm">Last updated: March 2025</p>
        </div>

        {/* Content */}
        <div className="prose prose-sm max-w-none space-y-10 text-foreground/80 leading-relaxed">

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">1. Agreement to Terms</h2>
            <p>
              By accessing or using the Syntecho website at syntecho.com ("Site") or engaging our software development services, you agree to be bound by these Terms and Conditions ("Terms"). If you do not agree to these Terms, please do not use our Site or services.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">2. Description of Services</h2>
            <p>
              Syntecho provides custom software development, system integration, business process automation, and technology consulting services. Specific service terms, deliverables, timelines, and pricing are governed by separate written agreements (Statements of Work or Service Agreements) entered into with each client.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">3. Use of Website</h2>
            <p className="mb-3">You agree to use this website only for lawful purposes and in a manner that does not:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Infringe the rights of any third party</li>
              <li>Transmit unsolicited or unauthorized advertising or promotional material</li>
              <li>Introduce viruses, malware, or other harmful code</li>
              <li>Attempt to gain unauthorized access to any part of the Site</li>
              <li>Scrape, harvest, or collect data from the Site without permission</li>
              <li>Impersonate any person or organization</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">4. Intellectual Property</h2>
            <p>
              All content on this website, including text, graphics, logos, images, and software, is the property of Syntecho or its content suppliers and is protected by applicable intellectual property laws. You may not reproduce, distribute, or create derivative works without our prior written consent.
            </p>
            <p className="mt-3">
              For client engagements, intellectual property ownership is defined in the applicable service agreement.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">5. Project Estimates and Proposals</h2>
            <p>
              Cost estimates provided through our website (including the Cost Estimator tool) are preliminary, non-binding estimates for informational purposes only. Final pricing, timelines, and scope are determined through a formal discovery process and are set forth in a signed Statement of Work.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">6. Confidentiality</h2>
            <p>
              Any information you share with us during consultations or project discussions is treated as confidential. We will not disclose your business information to third parties without your consent, except as required by law or as necessary to deliver services under a signed agreement.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">7. Disclaimer of Warranties</h2>
            <p>
              This website and its content are provided "as is" without warranties of any kind, either express or implied. Syntecho does not warrant that the Site will be uninterrupted, error-free, or free of viruses or other harmful components. We do not warrant the accuracy, completeness, or usefulness of any information on the Site.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">8. Limitation of Liability</h2>
            <p>
              To the fullest extent permitted by law, Syntecho shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the Site or reliance on any information provided herein. Our total liability for any claim related to these Terms shall not exceed $100.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">9. Third-Party Links</h2>
            <p>
              Our Site may contain links to third-party websites for your convenience. We do not endorse, control, or assume responsibility for the content or practices of any third-party sites. Accessing those sites is at your own risk.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">10. Privacy</h2>
            <p>
              Your use of this website is also governed by our <Link href="/privacy-policy" className="text-primary hover:underline">Privacy Policy</Link>, which is incorporated into these Terms by reference.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">11. Governing Law</h2>
            <p>
              These Terms are governed by the laws of the State of Florida, without regard to its conflict of law provisions. Any disputes arising under these Terms shall be subject to the exclusive jurisdiction of the courts located in Palm Beach County, Florida.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">12. Changes to Terms</h2>
            <p>
              We reserve the right to update these Terms at any time. We will indicate the revision date at the top of this page. Continued use of the Site after changes are posted constitutes your acceptance of the updated Terms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3">13. Contact Us</h2>
            <p>
              If you have questions about these Terms and Conditions, please contact us:
            </p>
            <div className="mt-3 p-4 bg-muted/40 rounded-lg border border-border/50">
              <p className="font-semibold text-foreground">Syntecho</p>
              <p>West Palm Beach, Florida</p>
              <p><a href="mailto:legal@syntecho.com" className="text-primary hover:underline">legal@syntecho.com</a></p>
              <p><a href="https://syntecho.com" className="text-primary hover:underline">syntecho.com</a></p>
            </div>
          </section>

        </div>

        {/* Footer Nav */}
        <div className="mt-16 pt-8 border-t border-border/50 flex flex-wrap gap-6 text-sm text-foreground/50">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <Link href="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link>
          <Link href="/contact" className="hover:text-primary transition-colors">Contact</Link>
        </div>

      </div>
    </main>
  )
}
