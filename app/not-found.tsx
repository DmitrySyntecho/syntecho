import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { MenuIcon } from '@/components/redesign/mega-menu'

const links = [
  { href: '/services', label: 'Explore Services' },
  { href: '/solutions', label: 'View Solutions' },
  { href: '/resources', label: 'Read Resources' },
  { href: '/about', label: 'About Us' },
]

export default function NotFound() {
  return (
    <main className="rd rd-dark relative min-h-[100svh] overflow-hidden">
      <div className="absolute inset-0" aria-hidden="true">
        <Image src="/images/scenes/not-found.webp" alt="" fill priority sizes="100vw" className="object-cover object-[70%_center] opacity-80" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, #0d0b1a 0%, rgba(13,11,26,0.92) 45%, rgba(13,11,26,0.45) 100%)' }} />
      </div>

      <div className="rd-container relative flex min-h-[100svh] flex-col justify-center gap-8 pt-[120px] pb-20">
        <span className="rd-kicker rd-in">
          <span className="rd-shard" aria-hidden="true" />
          Error 404
        </span>
        <h1 className="rd-h1 rd-in max-w-[640px] text-white" style={{ ['--d' as string]: '0.08s' }}>
          Page Not Found
        </h1>
        <p className="rd-lead rd-in max-w-[520px]" style={{ ['--d' as string]: '0.16s', color: 'var(--rd-on-dark-2)' }}>
          {"Sorry, we couldn't find the page you're looking for. It may have been moved or deleted."}
        </p>
        <div className="rd-in flex flex-col gap-3 sm:flex-row" style={{ ['--d' as string]: '0.24s' }}>
          <Link href="/" className="rd-btn rd-btn-primary">
            Back to Home <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/contact" className="rd-btn rd-btn-ghost">
            Contact Us
          </Link>
        </div>

        <div className="rd-in mt-6 flex max-w-[640px] flex-col gap-4" style={{ ['--d' as string]: '0.32s' }}>
          <span className="text-[14px]" style={{ color: 'var(--rd-on-dark-3)' }}>
            Looking for something specific?
          </span>
          <div className="grid gap-3 sm:grid-cols-2">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="rd-card rd-card-dark group flex items-center gap-4 p-3 pr-4">
                <MenuIcon href={l.href === '/services' ? '/web-development' : l.href === '/solutions' ? '/solutions/client-portal-system' : l.href} size={44} />
                <span className="flex-1 text-[15px] font-medium text-white">{l.label}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" style={{ color: 'var(--rd-on-dark-3)' }} />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
