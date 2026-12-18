'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Clock, ChevronLeft, ChevronRight } from 'lucide-react'
import { StickyCTA } from '@/components/sticky-cta'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { CtaBand, CtaLink } from '@/components/redesign/kit/blocks'
import { Reveal } from '@/components/redesign/motion'
import { categories, type BlogPost } from '@/lib/blog-data'

const POSTS_PER_PAGE = 6

interface ResourcesContentProps {
  allPosts: BlogPost[]
  featuredPosts: BlogPost[]
}

function BandHead({ kicker, title }: { kicker: string; title: string }) {
  return (
    <Reveal from="left" className="flex flex-col gap-5">
      <span className="rd-kicker">
        <span className="rd-shard" aria-hidden="true" />
        {kicker}
      </span>
      <h2 className="rd-h2">{title}</h2>
    </Reveal>
  )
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
      <PageHero
        kicker="Resources"
        title="Software Development Blog & Resources"
        description={
          <>
            Practical insights on business systems, AI automation, and software development.
            Written by the engineers who build this every day.
          </>
        }
        cta={{ label: 'Get a Free Assessment', href: '/tools/ai-readiness-assessment' }}
        secondary={{ label: 'Book a Call \u2192', href: '/contact' }}
      />

      {/* Featured Articles (only show on All Topics) */}
      {activeCategory === 'All Topics' && featuredPosts.length > 0 && (
        <section className="rd rd-paper py-20 md:py-24">
          <div className="rd-container flex flex-col gap-12">
            <BandHead kicker="Featured" title="Featured Articles" />
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {featuredPosts.map((post, index) => (
                <Reveal key={post.slug} from="up" delay={(index % 3) * 0.08}>
                  <ArticleCard post={post} featured />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Articles */}
      <section className="rd rd-white py-20 md:py-24">
        <div className="rd-container flex flex-col gap-10">
          <BandHead kicker="Articles" title={activeCategory === 'All Topics' ? 'All Articles' : activeCategory} />

          {/* Topic Filters */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                aria-pressed={activeCategory === cat}
                className="rounded-full px-4 py-2 text-[14px] font-medium transition-all duration-300"
                style={
                  activeCategory === cat
                    ? { background: 'var(--rd-ink)', color: '#fff' }
                    : { background: 'var(--rd-paper)', color: 'var(--rd-text-2)' }
                }
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {paginated.map((post, index) => (
              <Reveal key={post.slug} from="up" delay={(index % 3) * 0.06}>
                <ArticleCard post={post} />
              </Reveal>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="flex h-10 w-10 items-center justify-center rounded-[10px] transition-colors disabled:opacity-30"
                style={{ boxShadow: '0 0 0 1px var(--rd-line) inset', color: 'var(--rd-text-2)' }}
                aria-label="Previous page"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  type="button"
                  onClick={() => setCurrentPage(page)}
                  aria-current={currentPage === page ? 'page' : undefined}
                  className="flex h-10 w-10 items-center justify-center rounded-[10px] text-[14px] font-medium transition-colors"
                  style={
                    currentPage === page
                      ? { background: 'var(--rd-ink)', color: '#fff' }
                      : { color: 'var(--rd-text-2)' }
                  }
                >
                  {page}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="flex h-10 w-10 items-center justify-center rounded-[10px] transition-colors disabled:opacity-30"
                style={{ boxShadow: '0 0 0 1px var(--rd-line) inset', color: 'var(--rd-text-2)' }}
                aria-label="Next page"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </section>

      <CtaBand
        title="Want a personalized assessment?"
        text="Skip the reading. Get a free systems assessment specific to your business."
        action={<CtaLink href="/tools/ai-readiness-assessment">Get a Free Assessment</CtaLink>}
        secondary={{ label: 'Book a Call', href: '/contact' }}
      />

      {/* Sticky CTA bar */}
      <StickyCTA />
    </>
  )
}

function ArticleCard({ post, featured = false }: { post: BlogPost; featured?: boolean }) {
  return (
    <Link href={`/resources/${post.slug}`} className="rd-card rd-card-light group flex h-full flex-col overflow-hidden">
      {/* Hero Image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-[16px]" style={{ background: 'var(--rd-paper)' }}>
        {post.image && (
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        )}
        {featured && (
          <span className="absolute left-3 top-3 rounded-full px-3 py-1 font-mono text-[12px] text-white" style={{ background: 'var(--rd-ink)' }}>
            Featured
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[12px]">
          <span style={{ color: 'var(--rd-accent)' }}>{post.category}</span>
          {post.industry && (
            <>
              <span style={{ color: 'var(--rd-text-3)' }}>{'|'}</span>
              <span style={{ color: 'var(--rd-text-3)' }}>{post.industry}</span>
            </>
          )}
        </div>

        <h3 className="rd-h3 transition-colors duration-500 group-hover:text-[color:var(--rd-accent)]">{post.title}</h3>
        <p className="rd-body flex-1" style={{ color: 'var(--rd-text-2)' }}>
          {post.description}
        </p>

        <div className="mt-2 flex items-center justify-between border-t pt-4 text-[13px]" style={{ borderColor: 'var(--rd-line)', color: 'var(--rd-text-3)' }}>
          <div className="flex items-center gap-4">
            <span>{post.publishedAt}</span>
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {post.readTime}
            </span>
          </div>
          <span className="flex items-center gap-1 font-medium opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ color: 'var(--rd-accent)' }}>
            Read <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </Link>
  )
}
