import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

const capabilities = [
  'Custom software tailored to your processes',
  'AI automation to eliminate repetitive work',
  'ERP systems to centralize operations',
  'API integrations to connect everything',
  'Dashboards for real-time visibility',
]

export function SolutionSection() {
  return (
    <section className="relative py-24 bg-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <FadeIn>
            <div>
              <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
                How We Help
              </span>
              <h2 className="mt-4 text-3xl md:text-4xl font-bold leading-tight text-slate-900 text-balance">
                We Build the Systems That Run Your Business
              </h2>
              <p className="mt-6 text-lg text-slate-600 font-medium">
                We don&apos;t sell software.
              </p>
              <p className="mt-4 text-base text-slate-500 leading-relaxed">
                We design and implement the infrastructure behind your business — the systems that connect your operations, automate workflows, and give you full control.
              </p>
              
              <ul className="mt-8 space-y-4">
                {capabilities.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                    <span className="text-slate-600">{item}</span>
                  </li>
                ))}
              </ul>
              
              <p className="mt-8 text-base text-slate-700 font-semibold">
                Everything works together — as one system.
              </p>

              <div className="mt-8">
                <Link
                  href="/how-we-work"
                  className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
                >
                  See how we work
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </FadeIn>

          {/* Right: Image */}
          <FadeIn delay={150}>
            <div className="relative">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl shadow-slate-200/50">
                <Image
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop"
                  alt="Team collaborating on software development"
                  fill
                  className="object-cover"
                />
              </div>
              {/* Floating stats card */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-5 border border-slate-100">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <CheckCircle2 className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-slate-900">50+</p>
                    <p className="text-sm text-slate-500">Projects Delivered</p>
                  </div>
                </div>
              </div>
              {/* Decorative gradient blob */}
              <div className="absolute -top-8 -right-8 h-32 w-32 bg-gradient-to-br from-violet-200 to-cyan-200 rounded-full blur-3xl opacity-60" />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
