'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export default function QualificationPage() {
  const [formData, setFormData] = useState({
    companySize: '',
    budget: '',
    complexity: '',
    timeline: '',
    mainChallenge: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Log form data
    console.log('[v0] Lead qualification form submitted:', formData)
    setSubmitted(true)
    // In production, this would send data to a backend and schedule a call
  }

  if (submitted) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
        <section className="py-24 px-4 md:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <FadeIn>
              <div className="mb-6 flex justify-center">
                <CheckCircle2 size={64} className="text-green-600" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
                Great! We're Ready to Talk
              </h1>
              <p className="text-lg text-foreground/70 mb-8 text-balance leading-relaxed">
                Based on your assessment and qualification, we've identified this as a strong fit. Our team will contact you within 24 hours to schedule your strategy call.
              </p>
              <div className="bg-primary/5 border border-primary/20 rounded-lg p-8 mb-8 text-left">
                <h3 className="font-bold text-foreground mb-4">What to Expect Next:</h3>
                <ul className="space-y-3 text-foreground/70">
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold mt-1">1.</span>
                    <span>We'll review your assessment and qualification details to understand your situation</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold mt-1">2.</span>
                    <span>Our strategist will lead a 45-minute call to dive deeper into your systems, challenges, and goals</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold mt-1">3.</span>
                    <span>We'll outline a preliminary approach and next steps if it makes sense to work together</span>
                  </li>
                </ul>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/" className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all">
                  Back to Home <ArrowRight size={20} className="ml-2" />
                </Link>
                <Link href="/solutions" className="inline-flex items-center justify-center px-8 py-4 border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary/10 transition-all">
                  Explore Solutions
                </Link>
              </div>
            </FadeIn>
          </div>
        </section>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      {/* Hero */}
      <section className="py-20 px-4 md:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-sm font-semibold text-primary mb-6">
              Step 2 of 3: Qualification
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              Let's Qualify Your Project
            </h1>
            <p className="text-lg text-foreground/70 text-balance leading-relaxed">
              Help us understand your situation better so we can determine the best approach and schedule your strategy call.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Form */}
      <section className="py-20 px-4 md:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <FadeIn>
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Company Size */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">
                  Company Size *
                </label>
                <select
                  name="companySize"
                  value={formData.companySize}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-border/50 bg-card text-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                >
                  <option value="">Select company size</option>
                  <option value="1-10">1-10 employees</option>
                  <option value="11-50">11-50 employees</option>
                  <option value="51-200">51-200 employees</option>
                  <option value="201-500">201-500 employees</option>
                  <option value="500+">500+ employees</option>
                </select>
              </div>

              {/* Budget Range */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">
                  Project Budget Range *
                </label>
                <select
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-border/50 bg-card text-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                >
                  <option value="">Select budget range</option>
                  <option value="under-50k">Under $50k</option>
                  <option value="50k-100k">$50k - $100k</option>
                  <option value="100k-250k">$100k - $250k</option>
                  <option value="250k-500k">$250k - $500k</option>
                  <option value="500k+">$500k+</option>
                </select>
              </div>

              {/* Project Complexity */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">
                  Project Complexity *
                </label>
                <select
                  name="complexity"
                  value={formData.complexity}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-border/50 bg-card text-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                >
                  <option value="">Select complexity level</option>
                  <option value="straightforward">Straightforward (clear requirements, limited integrations)</option>
                  <option value="moderate">Moderate (multiple systems, some custom work)</option>
                  <option value="complex">Complex (many integrations, AI, significant customization)</option>
                  <option value="enterprise">Enterprise (multi-phase, large-scale transformation)</option>
                </select>
              </div>

              {/* Timeline */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">
                  Desired Timeline *
                </label>
                <select
                  name="timeline"
                  value={formData.timeline}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-border/50 bg-card text-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                >
                  <option value="">Select timeline</option>
                  <option value="urgent">Urgent (1-3 months)</option>
                  <option value="soon">Soon (3-6 months)</option>
                  <option value="flexible">Flexible (6-12 months)</option>
                  <option value="planning">Still planning (12+ months)</option>
                </select>
              </div>

              {/* Main Challenge */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">
                  What's Your Main Challenge? *
                </label>
                <textarea
                  name="mainChallenge"
                  value={formData.mainChallenge}
                  onChange={handleChange}
                  required
                  placeholder="Describe the main business challenge you're trying to solve..."
                  className="w-full px-4 py-3 rounded-lg border border-border/50 bg-card text-foreground placeholder:text-foreground/40 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all min-h-24 resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all flex items-center justify-center gap-2"
              >
                Schedule Strategy Call <ArrowRight size={20} />
              </button>

              <p className="text-sm text-foreground/50 text-center">
                By submitting, you agree to be contacted about your project. We typically respond within 24 hours.
              </p>
            </form>
          </FadeIn>
        </div>
      </section>
    </main>
  )
}
