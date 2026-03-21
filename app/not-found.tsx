import Link from 'next/link'
import { ArrowRight, Home } from 'lucide-react'

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 py-20 bg-gradient-to-b from-background to-background/80">
      <div className="max-w-2xl text-center">
        <h1 className="text-6xl md:text-8xl font-bold text-foreground mb-4">404</h1>
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">Page Not Found</h2>
        <p className="text-lg text-foreground/70 mb-8">
          Sorry, we couldn't find the page you're looking for. It may have been moved or deleted.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
          >
            <Home size={20} />
            Back to Home
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 border-2 border-primary text-primary px-6 py-3 rounded-lg font-semibold hover:bg-primary/10 transition-colors"
          >
            Contact Us <ArrowRight size={20} />
          </Link>
        </div>

        <div className="bg-card/30 border border-border/50 rounded-lg p-8">
          <p className="text-foreground/70 mb-6">Looking for something specific?</p>
          <div className="grid sm:grid-cols-2 gap-4 text-left">
            <Link href="/services" className="flex items-center gap-2 text-primary hover:underline">
              <ArrowRight size={16} /> Explore Services
            </Link>
            <Link href="/solutions" className="flex items-center gap-2 text-primary hover:underline">
              <ArrowRight size={16} /> View Solutions
            </Link>
            <Link href="/resources" className="flex items-center gap-2 text-primary hover:underline">
              <ArrowRight size={16} /> Read Resources
            </Link>
            <Link href="/about" className="flex items-center gap-2 text-primary hover:underline">
              <ArrowRight size={16} /> About Us
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
