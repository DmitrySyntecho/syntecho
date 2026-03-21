import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, ArrowLeft, Clock, Calendar, User } from 'lucide-react'
import { PortableText, type PortableTextComponents } from '@portabletext/react'
import { FadeIn } from '@/components/fade-in'
import { getPostBySlug, getAllPostSlugs } from './queries'
import { urlFor } from '@/lib/sanity/image'
import {
  posts as mockPosts,
  getPostBySlug as getMockPostBySlug,
  getRelatedPosts as getMockRelatedPosts,
  type BlogPost,
} from '@/lib/blog-data'
import type { SanityPost, SanityRelatedPost } from '../queries'

/* Allow slugs not returned by generateStaticParams to be rendered on-demand */
export const dynamicParams = true

/* ─── Static params for build ─── */
export async function generateStaticParams() {
  try {
    const slugs = await getAllPostSlugs()
    const sanityParams = slugs.map((s) => ({ slug: s.slug.current }))
    // Also include mock slugs to ensure they still render
    const mockParams = mockPosts.map((p) => ({ slug: p.slug }))
    const allSlugs = new Map<string, { slug: string }>()
    for (const p of [...sanityParams, ...mockParams]) {
      allSlugs.set(p.slug, p)
    }
    return Array.from(allSlugs.values())
  } catch {
    return mockPosts.map((post) => ({ slug: post.slug }))
  }
}

/* ─── Helpers ─── */
function formatDate(isoDate: string): string {
  const date = new Date(isoDate)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

function sanityPostToMeta(sanityPost: SanityPost) {
  const slug = sanityPost.slug.current
  const mockPost = mockPosts.find((p) => p.slug === slug)

  return {
    slug,
    title: sanityPost.title,
    description: mockPost?.description ?? 'Read this article to learn more.',
    category: mockPost?.category ?? 'Guides',
    image: sanityPost.image
      ? urlFor(sanityPost.image).width(1200).height(750).url()
      : (mockPost?.image ?? '/images/blog/default.jpg'),
    readTime: mockPost?.readTime ?? '5 min read',
    publishedAt: sanityPost.publishedAt
      ? formatDate(sanityPost.publishedAt)
      : (mockPost?.publishedAt ?? 'January 1, 2026'),
    updatedAt: mockPost?.updatedAt ?? (sanityPost.publishedAt ? formatDate(sanityPost.publishedAt) : 'January 1, 2026'),
    author: mockPost?.author ?? 'Syntheco Engineering',
    industry: mockPost?.industry ?? null,
    body: sanityPost.body,
  }
}

/* ─── Metadata (SEO from Sanity) ─── */
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params

  try {
    const sanityPost = await getPostBySlug(slug)
    if (sanityPost) {
      const seo = sanityPost.seo
      const meta = sanityPostToMeta(sanityPost)
      const title = seo?.metaTitle || `${meta.title} | Syntheco Resources`
      const description = seo?.metaDescription || meta.description

      const ogImage = seo?.openGraphImage
        ? urlFor(seo.openGraphImage).width(1200).height(630).url()
        : meta.image

      const metadata: Record<string, unknown> = {
        title,
        description,
        openGraph: {
          title: seo?.openGraphTitle || title,
          description: seo?.openGraphDescription || description,
          images: ogImage ? [{ url: ogImage, width: 1200, height: 630 }] : undefined,
          type: 'article',
        },
        twitter: {
          card: 'summary_large_image',
          title: seo?.openGraphTitle || title,
          description: seo?.openGraphDescription || description,
          images: ogImage ? [ogImage] : undefined,
        },
      }

      if (seo?.canonicalUrl) {
        metadata.alternates = { canonical: seo.canonicalUrl }
      }

      if (seo?.robotsDirective) {
        const [index, follow] = seo.robotsDirective.split(',').map((s: string) => s.trim())
        metadata.robots = {
          index: index !== 'noindex',
          follow: follow !== 'nofollow',
        }
      }

      return metadata
    }
  } catch {
    // fall through to mock
  }

  const mockPost = getMockPostBySlug(slug)
  if (!mockPost) return { title: 'Not Found' }
  return {
    title: `${mockPost.title} | Syntheco Resources`,
    description: mockPost.description,
  }
}

/* ─── Portable Text components ─── */
const portableTextComponents: PortableTextComponents = {
  block: {
    h1: ({ children }) => (
      <h1
        className="mt-10 mb-4 text-3xl font-bold tracking-tight"
        style={{ color: 'oklch(0.12 0.02 285)' }}
      >
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2
        className="mt-10 mb-4 text-2xl font-bold tracking-tight"
        style={{ color: 'oklch(0.12 0.02 285)' }}
      >
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3
        className="mt-8 mb-3 text-xl font-semibold"
        style={{ color: 'oklch(0.18 0.02 285)' }}
      >
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4
        className="mt-6 mb-2 text-lg font-semibold"
        style={{ color: 'oklch(0.18 0.02 285)' }}
      >
        {children}
      </h4>
    ),
    normal: ({ children }) => (
      <p
        className="my-4 text-base leading-relaxed"
        style={{ color: 'oklch(0.3 0.02 285)' }}
      >
        {children}
      </p>
    ),
    blockquote: ({ children }) => (
      <blockquote
        className="my-6 border-l-4 pl-4 italic"
        style={{ borderColor: 'oklch(0.42 0.22 290)', color: 'oklch(0.35 0.02 285)' }}
      >
        {children}
      </blockquote>
    ),
  },
  marks: {
    strong: ({ children }) => (
      <strong style={{ color: 'oklch(0.15 0.02 285)' }}>{children}</strong>
    ),
    em: ({ children }) => <em>{children}</em>,
    code: ({ children }) => (
      <code
        style={{
          background: 'oklch(0.95 0.01 285)',
          padding: '0.15em 0.4em',
          borderRadius: '4px',
          fontSize: '0.9em',
        }}
      >
        {children}
      </code>
    ),
    link: ({ children, value }) => (
      <a
        href={value?.href}
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium underline underline-offset-4 transition-colors hover:text-primary"
        style={{ color: 'oklch(0.42 0.22 290)' }}
      >
        {children}
      </a>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="my-4 ml-6 list-disc space-y-2">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="my-4 ml-6 list-decimal space-y-2">{children}</ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => (
      <li
        className="text-base leading-relaxed"
        style={{ color: 'oklch(0.35 0.02 285)' }}
      >
        {children}
      </li>
    ),
    number: ({ children }) => (
      <li
        className="text-base leading-relaxed"
        style={{ color: 'oklch(0.35 0.02 285)' }}
      >
        {children}
      </li>
    ),
  },
}

/* ─── Markdown content renderer (for mock posts) ─── */
function ContentRenderer({ content }: { content: string }) {
  const lines = content.split('\n')
  const elements: React.ReactNode[] = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i]

    if (line.startsWith('## ')) {
      const text = line.replace('## ', '')
      const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
      elements.push(
        <h2
          key={`h2-${i}`}
          id={id}
          className="mt-10 mb-4 text-2xl font-bold tracking-tight"
          style={{ color: 'oklch(0.12 0.02 285)' }}
        >
          {text}
        </h2>
      )
      i++
      continue
    }

    if (line.startsWith('### ')) {
      const text = line.replace('### ', '')
      elements.push(
        <h3
          key={`h3-${i}`}
          className="mt-8 mb-3 text-xl font-semibold"
          style={{ color: 'oklch(0.18 0.02 285)' }}
        >
          {text}
        </h3>
      )
      i++
      continue
    }

    if (line.startsWith('- ')) {
      const listItems: string[] = []
      while (i < lines.length && lines[i].startsWith('- ')) {
        listItems.push(lines[i].replace('- ', ''))
        i++
      }
      elements.push(
        <ul key={`ul-${i}`} className="my-4 ml-6 list-disc space-y-2">
          {listItems.map((item, idx) => (
            <li
              key={idx}
              className="text-base leading-relaxed"
              style={{ color: 'oklch(0.35 0.02 285)' }}
              dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(item) }}
            />
          ))}
        </ul>
      )
      continue
    }

    if (/^\d+\.\s/.test(line)) {
      const listItems: string[] = []
      while (i < lines.length && /^\d+\.\s/.test(lines[i])) {
        listItems.push(lines[i].replace(/^\d+\.\s/, ''))
        i++
      }
      elements.push(
        <ol key={`ol-${i}`} className="my-4 ml-6 list-decimal space-y-2">
          {listItems.map((item, idx) => (
            <li
              key={idx}
              className="text-base leading-relaxed"
              style={{ color: 'oklch(0.35 0.02 285)' }}
              dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(item) }}
            />
          ))}
        </ol>
      )
      continue
    }

    if (line.trim() === '') {
      i++
      continue
    }

    elements.push(
      <p
        key={`p-${i}`}
        className="my-4 text-base leading-relaxed"
        style={{ color: 'oklch(0.3 0.02 285)' }}
        dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(line) }}
      />
    )
    i++
  }

  return <>{elements}</>
}

function formatInlineMarkdown(text: string): string {
  let result = text.replace(/\*\*(.*?)\*\*/g, '<strong style="color:oklch(0.15 0.02 285)">$1</strong>')
  result = result.replace(/\*(.*?)\*/g, '<em>$1</em>')
  result = result.replace(/`(.*?)`/g, '<code style="background:oklch(0.95 0.01 285);padding:0.15em 0.4em;border-radius:4px;font-size:0.9em">$1</code>')
  return result
}

/* ─── Page component ─── */
export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params

  // Try Sanity first, fallback to mock
  let post: {
    slug: string
    title: string
    description: string
    category: string
    image: string
    readTime: string
    publishedAt: string
    updatedAt: string
    author: string
    industry: string | null
    body: unknown[] | null
    content: string
  }

  let relatedMock: BlogPost[] = []
  let relatedSanity: SanityRelatedPost[] = []

  try {
    const sanityPost = await getPostBySlug(slug)
    if (sanityPost) {
      const meta = sanityPostToMeta(sanityPost)
      const mockPost = mockPosts.find((p) => p.slug === slug)
      post = {
        ...meta,
        body: meta.body,
        content: mockPost?.content ?? '',
      }
      // Use Sanity relatedPosts if available, else fall back to mock
      if (sanityPost.relatedPosts && sanityPost.relatedPosts.length > 0) {
        relatedSanity = sanityPost.relatedPosts
      } else if (mockPost) {
        relatedMock = getMockRelatedPosts(mockPost)
      }
    } else {
      const mockPost = getMockPostBySlug(slug)
      if (!mockPost) notFound()
      post = { ...mockPost, body: null }
      relatedMock = getMockRelatedPosts(mockPost)
    }
  } catch {
    const mockPost = getMockPostBySlug(slug)
    if (!mockPost) notFound()
    post = { ...mockPost, body: null }
    relatedMock = getMockRelatedPosts(mockPost)
  }

  const hasRelated = relatedSanity.length > 0 || relatedMock.length > 0

  // Determine if we should use Portable Text or Markdown
  const hasPortableTextBody = post.body && Array.isArray(post.body) && post.body.length > 0
  const hasMarkdownContent = post.content && post.content.trim().length > 0

  // Split markdown content for mid-article CTA
  let firstHalf = ''
  let secondHalf = ''
  if (!hasPortableTextBody && hasMarkdownContent) {
    const contentSections = post.content.trim().split('\n\n')
    const midPoint = Math.floor(contentSections.length / 2)
    firstHalf = contentSections.slice(0, midPoint).join('\n\n')
    secondHalf = contentSections.slice(midPoint).join('\n\n')
  }

  return (
    <>
      {/* Dark Hero Banner */}
      <section
        className="relative overflow-hidden pt-28 pb-12 lg:pt-36 lg:pb-16"
        style={{ backgroundColor: 'oklch(0.42 0.22 290)' }}
      >
        {/* Subtle pattern overlay */}
        <div className="pointer-events-none absolute inset-0 opacity-10">
          <div className="dot-grid absolute inset-0" />
        </div>
        <div className="pointer-events-none absolute top-0 right-0 h-full w-1/2 bg-gradient-to-l from-black/15 to-transparent" />

        <div className="relative mx-auto max-w-7xl px-6">
          <FadeIn>
            {/* Breadcrumb */}
            <Link
              href="/resources"
              className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-white/70 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Resources
            </Link>

            {/* Category + Industry */}
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                {post.category}
              </span>
              {post.industry && (
                <span className="text-sm text-white/60">{post.industry}</span>
              )}
            </div>

            {/* Title */}
            <h1 className="mt-5 max-w-3xl text-3xl font-bold leading-tight tracking-tight text-white md:text-4xl lg:text-5xl text-balance">
              {post.title}
            </h1>

            {/* Divider bar */}
            <div className="mt-5 h-1 w-16 rounded-full bg-white/40" />

            {/* Description */}
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">
              {post.description}
            </p>

            {/* CTA */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/tools/ai-readiness-assessment"
                className="group inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-semibold shadow-lg transition-all hover:bg-white/90"
                style={{ color: 'oklch(0.42 0.22 290)' }}
              >
                Get a Free Assessment <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/contact"
                className="text-sm font-medium text-white/70 transition-colors hover:text-white"
              >
                {'Book a Call \u2192'}
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Author bar */}
      <section className="section-light relative pb-8 pt-6">
        <div className="mx-auto max-w-7xl px-6">
          {/* Breadcrumb */}
          <FadeIn>
            <div className="mb-4 flex items-center gap-2 text-sm" style={{ color: 'oklch(0.42 0.15 290)' }}>
              <Link href="/resources" className="hover:underline">Resources</Link>
              <span>{'\u203A'}</span>
              <span style={{ color: 'oklch(0.3 0.02 285)' }}>{post.category}</span>
            </div>
          </FadeIn>

          {/* Author + Date + Read Time */}
          <FadeIn>
            <div className="mb-8 flex flex-wrap items-center gap-5">
              <div className="flex items-center gap-2">
                <div
                  className="flex h-9 w-9 items-center justify-center rounded-full"
                  style={{ backgroundColor: 'oklch(0.93 0.01 285)' }}
                >
                  <User className="h-4 w-4" style={{ color: 'oklch(0.45 0.02 285)' }} />
                </div>
                <div>
                  <p className="text-xs" style={{ color: 'oklch(0.5 0.02 285)' }}>Written by</p>
                  <p className="text-sm font-semibold" style={{ color: 'oklch(0.15 0.02 285)' }}>
                    {post.author}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-sm" style={{ color: 'oklch(0.5 0.02 285)' }}>
                <Calendar className="h-4 w-4" />
                {post.publishedAt}
              </div>
              {post.updatedAt !== post.publishedAt && (
                <span className="text-xs" style={{ color: 'oklch(0.6 0.01 285)' }}>
                  Updated {post.updatedAt}
                </span>
              )}
              <div className="flex items-center gap-1.5 text-sm" style={{ color: 'oklch(0.5 0.02 285)' }}>
                <Clock className="h-4 w-4" />
                {post.readTime}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Content + Sidebar */}
      <section className="section-light relative py-8 pb-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col gap-12 lg:flex-row">
            {/* Left Sidebar */}
            <aside className="order-2 w-full shrink-0 lg:order-1 lg:w-64 xl:w-72">
              <div className="lg:sticky lg:top-24">
                {/* Category Navigation */}
                <div className="mb-6">
                  <h3
                    className="mb-3 text-sm font-bold uppercase tracking-wider"
                    style={{ color: 'oklch(0.2 0.02 285)' }}
                  >
                    Resources
                  </h3>
                  <nav className="flex flex-col gap-0.5">
                    {['Business Systems', 'AI Automation', 'Use Cases', 'Guides', 'Platform Comparisons'].map((cat) => (
                      <Link
                        key={cat}
                        href={`/resources?category=${encodeURIComponent(cat)}`}
                        className="block rounded-md px-3 py-2 text-sm font-medium transition-colors"
                        style={
                          post.category === cat
                            ? { color: 'oklch(0.42 0.22 290)', fontWeight: 700, textDecoration: 'underline', textUnderlineOffset: '4px', textDecorationStyle: 'dotted' as const }
                            : { color: 'oklch(0.42 0.15 290)' }
                        }
                      >
                        {cat}
                      </Link>
                    ))}
                  </nav>
                </div>

                {/* Sidebar CTA */}
                <div
                  className="mb-6 rounded-xl p-5"
                  style={{ backgroundColor: 'oklch(0.42 0.22 290)', color: 'oklch(0.98 0.005 285)' }}
                >
                  <h3 className="text-base font-bold">Get a Free Assessment</h3>
                  <p className="mt-2 text-sm leading-relaxed" style={{ opacity: 0.85 }}>
                    See how your systems stack up and where to improve.
                  </p>
                  <Link
                    href="/tools/ai-readiness-assessment"
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors"
                    style={{ backgroundColor: 'oklch(0.98 0.005 285)', color: 'oklch(0.42 0.22 290)' }}
                  >
                    Start Now <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                {/* Related Posts */}
                {hasRelated && (
                  <div>
                    <h3
                      className="mb-3 text-sm font-semibold uppercase tracking-wider"
                      style={{ color: 'oklch(0.5 0.02 285)' }}
                    >
                      Related Articles
                    </h3>
                    <div className="flex flex-col gap-3">
                      {relatedSanity.length > 0
                        ? relatedSanity.map((rel) => (
                            <Link
                              key={rel._id}
                              href={`/resources/${rel.slug.current}`}
                              className="group block rounded-lg border p-3 transition-colors hover:border-primary/30"
                              style={{ borderColor: 'oklch(0.9 0.01 285)', backgroundColor: 'oklch(1 0 0)' }}
                            >
                              <h4
                                className="text-sm font-medium leading-snug group-hover:text-foreground"
                                style={{ color: 'oklch(0.25 0.02 285)' }}
                              >
                                {rel.title}
                              </h4>
                              {rel.publishedAt && (
                                <div className="mt-1 flex items-center gap-1 text-xs" style={{ color: 'oklch(0.55 0.02 285)' }}>
                                  <Calendar className="h-3 w-3" />
                                  {formatDate(rel.publishedAt)}
                                </div>
                              )}
                            </Link>
                          ))
                        : relatedMock.map((rel) => (
                            <Link
                              key={rel.slug}
                              href={`/resources/${rel.slug}`}
                              className="group block rounded-lg border p-3 transition-colors hover:border-primary/30"
                              style={{ borderColor: 'oklch(0.9 0.01 285)', backgroundColor: 'oklch(1 0 0)' }}
                            >
                              <span className="text-xs font-medium text-primary">{rel.category}</span>
                              <h4
                                className="mt-1 text-sm font-medium leading-snug group-hover:text-foreground"
                                style={{ color: 'oklch(0.25 0.02 285)' }}
                              >
                                {rel.title}
                              </h4>
                              <div className="mt-1 flex items-center gap-1 text-xs" style={{ color: 'oklch(0.55 0.02 285)' }}>
                                <Clock className="h-3 w-3" />
                                {rel.readTime}
                              </div>
                            </Link>
                          ))}
                    </div>
                  </div>
                )}
              </div>
            </aside>

            {/* Main Content */}
            <article className="order-1 min-w-0 flex-1 lg:order-2">
              {hasPortableTextBody ? (
                <>
                  <div className="prose-light">
                    <PortableText value={post.body as unknown[]} components={portableTextComponents} />
                  </div>
                </>
              ) : hasMarkdownContent ? (
                <>
                  {/* First half of content */}
                  <div className="prose-light">
                    <ContentRenderer content={firstHalf} />
                  </div>

                  {/* Mid-Article CTA */}
                  <div
                    className="my-10 rounded-2xl border p-6 md:p-8"
                    style={{ borderColor: 'oklch(0.78 0.1 290)', backgroundColor: 'oklch(0.97 0.01 290)' }}
                  >
                    <h3 className="text-xl font-bold" style={{ color: 'oklch(0.15 0.02 285)' }}>
                      Ready to fix your systems?
                    </h3>
                    <p
                      className="mt-2 max-w-lg leading-relaxed"
                      style={{ color: 'oklch(0.4 0.02 285)' }}
                    >
                      Get a free assessment of your current stack and a roadmap for where to go next.
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-4">
                      <Link
                        href="/tools/ai-readiness-assessment"
                        className="group inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90"
                      >
                        Get a Free Assessment
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                      <Link
                        href="/contact"
                        className="text-sm font-medium underline underline-offset-4 transition-colors"
                        style={{ color: 'oklch(0.4 0.02 285)', textDecorationColor: 'oklch(0.75 0.02 285)' }}
                      >
                        Or book a call
                      </Link>
                    </div>
                  </div>

                  {/* Second half of content */}
                  <div className="prose-light">
                    <ContentRenderer content={secondHalf} />
                  </div>
                </>
              ) : (
                <p style={{ color: 'oklch(0.4 0.02 285)' }}>No content available for this article.</p>
              )}
            </article>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section
        className="relative py-10 md:py-14"
        style={{ backgroundColor: 'oklch(0.52 0.22 290)' }}
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div>
              <h2
                className="text-2xl font-bold md:text-3xl text-balance"
                style={{ color: 'oklch(0.98 0.005 285)' }}
              >
                Looking to upgrade your systems?
              </h2>
              <p className="mt-2 max-w-lg" style={{ color: 'oklch(0.88 0.02 290)' }}>
                It starts with a conversation. Get a free assessment and a clear plan.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Link
                href="/tools/ai-readiness-assessment"
                className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold transition-colors"
                style={{ backgroundColor: 'oklch(0.98 0.005 285)', color: 'oklch(0.52 0.22 290)' }}
              >
                Get an Assessment <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl border px-6 py-3.5 text-sm font-semibold transition-colors"
                style={{ borderColor: 'oklch(0.75 0.1 290)', color: 'oklch(0.98 0.005 285)' }}
              >
                Book a Call
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Related Articles Grid */}
      {hasRelated && (
        <section className="section-light relative py-16">
          <div className="mx-auto max-w-7xl px-6">
            <h2 className="mb-8 text-2xl font-bold" style={{ color: 'oklch(0.15 0.02 285)' }}>
              Related Articles
            </h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedSanity.length > 0
                ? relatedSanity.map((rel) => {
                    const relImage = rel.image
                      ? urlFor(rel.image).width(800).height(500).url()
                      : null
                    return (
                      <Link
                        key={rel._id}
                        href={`/resources/${rel.slug.current}`}
                        className="group flex flex-col overflow-hidden rounded-2xl border transition-shadow hover:shadow-lg"
                        style={{ borderColor: 'oklch(0.9 0.01 285)', backgroundColor: 'oklch(1 0 0)' }}
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                          {relImage && (
                            <Image
                              src={relImage}
                              alt={rel.title}
                              fill
                              className="object-cover transition-transform duration-500 group-hover:scale-105"
                              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            />
                          )}
                        </div>
                        <div className="flex flex-1 flex-col p-5">
                          <h3
                            className="text-base font-semibold leading-snug"
                            style={{ color: 'oklch(0.15 0.02 285)' }}
                          >
                            {rel.title}
                          </h3>
                          {rel.publishedAt && (
                            <div
                              className="mt-2 flex items-center gap-1 text-xs"
                              style={{ color: 'oklch(0.55 0.02 285)' }}
                            >
                              <Calendar className="h-3 w-3" />
                              {formatDate(rel.publishedAt)}
                            </div>
                          )}
                        </div>
                      </Link>
                    )
                  })
                : relatedMock.map((rel) => (
                    <Link
                      key={rel.slug}
                      href={`/resources/${rel.slug}`}
                      className="group flex flex-col overflow-hidden rounded-2xl border transition-shadow hover:shadow-lg"
                      style={{ borderColor: 'oklch(0.9 0.01 285)', backgroundColor: 'oklch(1 0 0)' }}
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                        {rel.image && (
                          <Image
                            src={rel.image}
                            alt={rel.title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          />
                        )}
                      </div>
                      <div className="flex flex-1 flex-col p-5">
                        <span className="mb-1 text-xs font-semibold uppercase tracking-wider text-primary">
                          {rel.category}
                        </span>
                        <h3
                          className="text-base font-semibold leading-snug"
                          style={{ color: 'oklch(0.15 0.02 285)' }}
                        >
                          {rel.title}
                        </h3>
                        <p
                          className="mt-2 flex-1 text-sm leading-relaxed"
                          style={{ color: 'oklch(0.45 0.02 285)' }}
                        >
                          {rel.description}
                        </p>
                        <div
                          className="mt-3 flex items-center gap-1 text-xs"
                          style={{ color: 'oklch(0.55 0.02 285)' }}
                        >
                          <Clock className="h-3 w-3" />
                          {rel.readTime}
                        </div>
                      </div>
                    </Link>
                  ))}
            </div>
          </div>
        </section>
      )}

      {/* Sticky Bottom Bar */}
      <StickyBottomBar />
    </>
  )
}

/* ─── Sticky bottom CTA bar ─── */
function StickyBottomBar() {
  return (
    <div
      className="fixed right-0 bottom-0 left-0 z-40 border-t py-3 shadow-[0_-4px_20px_rgba(0,0,0,0.1)]"
      style={{ backgroundColor: 'oklch(0.52 0.22 290)', borderColor: 'oklch(0.45 0.22 290)' }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6">
        <div className="hidden sm:block">
          <p className="text-sm font-semibold" style={{ color: 'oklch(0.98 0.005 285)' }}>
            Need help with your systems?
          </p>
          <p className="text-xs" style={{ color: 'oklch(0.82 0.04 290)' }}>
            {'Free assessment \u2014 no commitment required'}
          </p>
        </div>
        <div className="flex w-full items-center gap-3 sm:w-auto">
          <Link
            href="/tools/ai-readiness-assessment"
            className="flex flex-1 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors sm:flex-none"
            style={{ backgroundColor: 'oklch(0.98 0.005 285)', color: 'oklch(0.52 0.22 290)' }}
          >
            Get an Assessment <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="hidden items-center justify-center gap-2 rounded-lg border px-5 py-2.5 text-sm font-semibold transition-colors sm:flex"
            style={{ borderColor: 'oklch(0.7 0.1 290)', color: 'oklch(0.98 0.005 285)' }}
          >
            Book a Call
          </Link>
        </div>
      </div>
    </div>
  )
}
