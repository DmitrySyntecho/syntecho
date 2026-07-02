'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Clock, ChevronLeft, ChevronRight } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'
import { BlogHeroAnimation } from '@/components/blog-hero-animation'
import { StickyCTA } from '@/components/sticky-cta'
import { cn } from '@/lib/utils'
import { categories, type BlogPost } from '@/lib/blog-data'

const POSTS_PER_PAGE = 6

interface ResourcesContentProps {
  allPosts: BlogPost[]
  featuredPosts: BlogPost[]
}

export function ResourcesContent({ allPosts, featuredPosts }: ResourcesContentProps) {
  const [activeCategory, setActiveCategory] = useState('All Topics')
  const [currentPage, setCurrentPage] = useState(1)

  const filtered = activeCategory === 'All Topics'
    ? allPosts
    : allPosts.filter((p) => p.category === activeCategory)

  const totalPages = Math.ceil(filtered.length / POSTS_PER_PAGE)
  const paginated = filtered.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  )

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat)
    setCurrentPage(1)
  }

  return (
    <>
      {/* Hero -- two-column with CTA + animated visual */}
      <section className="section-light relative pt-32 pb-12 lg:pt-40 lg:pb-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-center gap-10 lg:flex-row lg:items-start lg:gap-16">
            {/* Left column: text + CTA */}
            <div className="flex-1">
              <FadeIn>
                <h1 className="text-4xl font-bold leading-[1.1] tracking-tight md:text-5xl lg:text-6xl text-balance" style={{ color: 'oklch(0.15 0.02 285)' }}>
                  Software Development Blog & Resources
                </h1>
                <p className="mt-4 max-w-xl text-lg leading-relaxed" style={{ color: 'oklch(0.4 0.02 285)' }}>
                  Practical insights on business systems, AI automation, and software development.
                  Written by the engineers who build this every day.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    href="/tools/ai-readiness-assessment"
                    className="group inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90"
                  >
                    Get a Free Assessment <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    href="/contact"
                    className="text-sm font-medium transition-colors"
                    style={{ color: 'oklch(0.4 0.02 285)' }}
                  >
                    {'Book a Call \u2192'}
                  </Link>
                </div>
              </FadeIn>

              {/* Topic Filters */}
              <FadeIn delay={100}>
                <div className="mt-10 flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => handleCategoryChange(cat)}
                      className={cn(
                        'rounded-full border px-5 py-2 text-sm font-medium transition-all',
                        activeCategory === cat
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-border bg-card text-foreground/70 hover:border-primary/50 hover:text-foreground'
                      )}
                      style={activeCategory !== cat ? { borderColor: 'oklch(0.85 0.01 285)', backgroundColor: 'oklch(1 0 0)', color: 'oklch(0.35 0.02 285)' } : {}}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </FadeIn>
            </div>

            {/* Right column: animated visual */}
            <FadeIn delay={200} className="hidden shrink-0 lg:block">
              <BlogHeroAnimation />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Featured Articles (only show on All Topics) */}
      {activeCategory === 'All Topics' && featuredPosts.length > 0 && (
        <section className="section-light relative pb-16">
          <div className="mx-auto max-w-7xl px-6">
            <FadeIn>
              <div className="mb-8">
                <h2 className="text-2xl font-bold" style={{ color: 'oklch(0.15 0.02 285)' }}>
                  Featured Articles
                </h2>
                <div className="mt-2 h-1 w-12 rounded-full bg-primary" />
              </div>
            </FadeIn>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featuredPosts.map((post, index) => (
                <FadeIn key={post.slug} delay={index * 80}>
                  <ArticleCard post={post} featured />
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Articles */}
      <section className="section-light relative pb-8">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="mb-8">
              <h2 className="text-2xl font-bold" style={{ color: 'oklch(0.15 0.02 285)' }}>
                {activeCategory === 'All Topics' ? 'All Articles' : activeCategory}
              </h2>
              <div className="mt-2 h-1 w-12 rounded-full bg-primary" />
            </div>
          </FadeIn>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {paginated.map((post, index) => (
              <FadeIn key={post.slug} delay={index * 60}>
                <ArticleCard post={post} />
              </FadeIn>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <FadeIn>
              <div className="mt-12 flex items-center justify-center gap-2">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border transition-colors disabled:opacity-30"
                  style={{ borderColor: 'oklch(0.85 0.01 285)', color: 'oklch(0.35 0.02 285)' }}
                  aria-label="Previous page"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={cn(
                      'flex h-10 w-10 items-center justify-center rounded-lg text-sm font-medium transition-colors',
                      currentPage === page
                        ? 'bg-primary text-primary-foreground'
                        : 'hover:bg-secondary'
                    )}
                    style={currentPage !== page ? { color: 'oklch(0.35 0.02 285)' } : {}}
                  >
                    {page}
                  </button>
                ))}
                <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border transition-colors disabled:opacity-30"
                  style={{ borderColor: 'oklch(0.85 0.01 285)', color: 'oklch(0.35 0.02 285)' }}
                  aria-label="Next page"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </FadeIn>
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="section-light relative py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <FadeIn>
            <h2 className="text-3xl font-bold md:text-4xl text-balance" style={{ color: 'oklch(0.15 0.02 285)' }}>
              Want a personalized assessment?
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed" style={{ color: 'oklch(0.4 0.02 285)' }}>
              Skip the reading. Get a free systems assessment specific to your business.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/tools/ai-readiness-assessment"
                className="group inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90"
              >
                Get a Free Assessment <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/contact"
                className="text-sm font-medium underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground/60"
                style={{ color: 'oklch(0.35 0.02 285)' }}
              >
                Book a Call
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Sticky CTA bar */}
      <StickyCTA />
    </>
  )
}

function ArticleCard({ post, featured = false }: { post: BlogPost; featured?: boolean }) {
  return (
    <Link
      href={`/resources/${post.slug}`}
      className="card-light card-light-glow group flex h-full flex-col overflow-hidden rounded-2xl border"
      style={{ backgroundColor: 'oklch(1 0 0)', borderColor: 'oklch(0.9 0.01 285)' }}
    >
      {/* Hero Image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
        {post.image && (
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        )}
        {featured && (
          <div className="absolute top-3 left-3 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
            Featured
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            {post.category}
          </span>
          {post.industry && (
            <>
              <span style={{ color: 'oklch(0.7 0.01 285)' }}>{'|'}</span>
              <span className="text-xs font-medium" style={{ color: 'oklch(0.55 0.02 285)' }}>
                {post.industry}
              </span>
            </>
          )}
        </div>

        <h3 className="text-base font-semibold leading-snug" style={{ color: 'oklch(0.15 0.02 285)' }}>
          {post.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed" style={{ color: 'oklch(0.45 0.02 285)' }}>
          {post.description}
        </p>

        <div className="mt-4 flex items-center justify-between border-t pt-3" style={{ borderColor: 'oklch(0.92 0.01 285)' }}>
          <div className="flex items-center gap-4">
            <span className="text-xs" style={{ color: 'oklch(0.55 0.02 285)' }}>{post.publishedAt}</span>
            <div className="flex items-center gap-1 text-xs" style={{ color: 'oklch(0.55 0.02 285)' }}>
              <Clock className="h-3 w-3" />
              {post.readTime}
            </div>
          </div>
          <div className="flex items-center gap-1 text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
            Read <ArrowRight className="h-3.5 w-3.5" />
          </div>
        </div>
      </div>
    </Link>
  )
}
