import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, ArrowLeft, Clock, Calendar, User } from 'lucide-react'
import { PortableText, type PortableTextComponents } from '@portabletext/react'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { CtaBand, CtaLink } from '@/components/redesign/kit/blocks'
import { getPostBySlug, getAllPostSlugs } from './queries'
import { urlFor } from '@/lib/sanity/image'
import {
  posts as mockPosts,
  getPostBySlug as getMockPostBySlug,
  getRelatedPosts as getMockRelatedPosts,
  type BlogPost,
} from '@/lib/blog-data'
import type { SanityPost, SanityRelatedPost } from '../queries'
import { ogImage as ogCard } from '@/lib/og'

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
    author: mockPost?.author ?? 'Syntecho Engineering',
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
      const title = seo?.metaTitle || `${meta.title} | Syntecho Resources`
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
          images: ogImage ? [{ url: ogImage, width: 1200, height: 630 }] : ogCard(meta.title, `/resources/${slug}`),
          type: 'article',
        },
        twitter: {
          card: 'summary_large_image',
          title: seo?.openGraphTitle || title,
          description: seo?.openGraphDescription || description,
          images: ogImage ? [ogImage] : ogCard(meta.title, `/resources/${slug}`),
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
    title: `${mockPost.title} | Syntecho Resources`,
    description: mockPost.description,
    openGraph: {
      title: `${mockPost.title} | Syntecho Resources`,
      description: mockPost.description,
      type: 'article',
      images: ogCard(mockPost.title, `/resources/${slug}`),
    },
  }
}

/* ─── Portable Text components ─── */
/* Plain elements: the surrounding .rd-prose styles headings, lists, links and strong. */
const portableTextComponents: PortableTextComponents = {
  block: {
    h1: ({ children }) => <h1 className="text-[30px] font-medium leading-tight tracking-[-0.025em]" style={{ color: 'var(--rd-text)' }}>{children}</h1>,
    h2: ({ children }) => <h2>{children}</h2>,
    h3: ({ children }) => <h3>{children}</h3>,
    h4: ({ children }) => <h4 className="text-[18px] font-medium" style={{ color: 'var(--rd-text)' }}>{children}</h4>,
    normal: ({ children }) => <p>{children}</p>,
    blockquote: ({ children }) => (
      <blockquote className="border-l-2 pl-5" style={{ borderColor: 'var(--rd-accent)', color: 'var(--rd-text)' }}>
        {children}
      </blockquote>
    ),
  },
  marks: {
    strong: ({ children }) => <strong>{children}</strong>,
    em: ({ children }) => <em>{children}</em>,
    code: ({ children }) => (
      <code
        className="font-mono"
        style={{
          background: 'var(--rd-paper)',
          padding: '0.15em 0.4em',
          borderRadius: '6px',
          fontSize: '0.9em',
        }}
      >
        {children}
      </code>
    ),
    link: ({ children, value }) => (
      <a href={value?.href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    ),
  },
  list: {
    bullet: ({ children }) => <ul>{children}</ul>,
    number: ({ children }) => <ol className="list-decimal">{children}</ol>,
  },
  listItem: {
    bullet: ({ children }) => <li>{children}</li>,
    number: ({ children }) => <li>{children}</li>,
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
        <h2 key={`h2-${i}`} id={id}>
          {text}
        </h2>
      )
      i++
      continue
    }

    if (line.startsWith('### ')) {
      const text = line.replace('### ', '')
      elements.push(<h3 key={`h3-${i}`}>{text}</h3>)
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
        <ul key={`ul-${i}`}>
          {listItems.map((item, idx) => (
            <li key={idx} dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(item) }} />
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
        <ol key={`ol-${i}`} className="list-decimal">
          {listItems.map((item, idx) => (
            <li key={idx} dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(item) }} />
          ))}
        </ol>
      )
      continue
    }

    if (line.trim() === '') {
      i++
      continue
    }

    elements.push(<p key={`p-${i}`} dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(line) }} />)
    i++
  }

  return <>{elements}</>
}

function formatInlineMarkdown(text: string): string {
  let result = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
  result = result.replace(/\*(.*?)\*/g, '<em>$1</em>')
  result = result.replace(/`(.*?)`/g, '<code style="background:var(--rd-paper);padding:0.15em 0.4em;border-radius:6px;font-size:0.9em">$1</code>')
  return result
}

const muted = { color: 'var(--rd-text-3)' }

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
      <PageHero
        kicker={
          <>
            {post.category}
            {post.industry && <span style={{ color: 'var(--rd-on-dark-3)' }}>{` · ${post.industry}`}</span>}
          </>
        }
        title={post.title}
        description={post.description}
        cta={{ label: 'Get a Free Assessment', href: '/tools/ai-readiness-assessment' }}
        secondary={{ label: 'Book a Call \u2192', href: '/contact' }}
      />

      {/* Author bar */}
      <section className="rd rd-white border-b pt-8 pb-6" style={{ borderColor: 'var(--rd-line)' }}>
        <div className="rd-container flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px]">
            <Link href="/resources" className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[color:var(--rd-accent)]" style={{ color: 'var(--rd-text)' }}>
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Resources
            </Link>
            <div className="flex items-center gap-2" style={muted}>
              <Link href="/resources" className="transition-colors hover:text-[color:var(--rd-accent)]">Resources</Link>
              <span>{'\u203A'}</span>
              <span style={{ color: 'var(--rd-text-2)' }}>{post.category}</span>
            </div>
          </div>

          {/* Author + Date + Read Time */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-[14px]">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-full" style={{ background: 'var(--rd-paper)' }}>
                <User className="h-4 w-4" style={muted} />
              </span>
              <div>
                <p className="text-[12px]" style={muted}>Written by</p>
                <p className="font-medium" style={{ color: 'var(--rd-text)' }}>{post.author}</p>
              </div>
            </div>
            <span className="flex items-center gap-1.5" style={muted}>
              <Calendar className="h-4 w-4" />
              {post.publishedAt}
            </span>
            {post.updatedAt !== post.publishedAt && (
              <span className="text-[13px]" style={muted}>
                Updated {post.updatedAt}
              </span>
            )}
            <span className="flex items-center gap-1.5" style={muted}>
              <Clock className="h-4 w-4" />
              {post.readTime}
            </span>
          </div>
        </div>
      </section>

      {/* Content + Sidebar (Prose layout, built locally so the sidebar stays visible on mobile) */}
      <section className="rd rd-white py-16 md:py-20">
        <div className="rd-container grid gap-12 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-20">
          {/* Left Sidebar */}
          <aside className="order-2 lg:order-1">
            <div className="flex flex-col gap-8 lg:sticky lg:top-28">
              {/* Category Navigation */}
              <div className="flex flex-col gap-3">
                <span className="rd-kicker">
                  <span className="rd-shard" aria-hidden="true" />
                  Resources
                </span>
                <nav className="flex flex-col border-t" style={{ borderColor: 'var(--rd-line)' }}>
                  {['Business Systems', 'AI Automation', 'Use Cases', 'Guides', 'Platform Comparisons'].map((cat) => (
                    <Link
                      key={cat}
                      href={`/resources?category=${encodeURIComponent(cat)}`}
                      aria-current={post.category === cat ? 'page' : undefined}
                      className="border-b py-2.5 text-[15px] transition-colors hover:text-[color:var(--rd-accent)]"
                      style={{
                        borderColor: 'var(--rd-line)',
                        color: post.category === cat ? 'var(--rd-accent)' : 'var(--rd-text-2)',
                        fontWeight: post.category === cat ? 500 : 400,
                      }}
                    >
                      {cat}
                    </Link>
                  ))}
                </nav>
              </div>

              {/* Sidebar CTA */}
              <div className="rd-dark flex flex-col gap-3 rounded-[18px] p-6" style={{ background: 'var(--rd-ink)' }}>
                <h3 className="rd-h3 text-white">Get a Free Assessment</h3>
                <p className="rd-body" style={{ color: 'var(--rd-on-dark-2)' }}>
                  See how your systems stack up and where to improve.
                </p>
                <Link href="/tools/ai-readiness-assessment" className="rd-btn rd-btn-primary rd-btn-sm mt-2 w-full">
                  Start Now <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              {/* Related Posts */}
              {hasRelated && (
                <div className="flex flex-col gap-3">
                  <span className="font-mono text-[13px]" style={muted}>Related Articles</span>
                  <div className="flex flex-col gap-2">
                    {relatedSanity.length > 0
                      ? relatedSanity.map((rel) => (
                          <Link key={rel._id} href={`/resources/${rel.slug.current}`} className="rd-card rd-card-light group block p-4">
                            <h4 className="text-[14px] font-medium leading-snug transition-colors group-hover:text-[color:var(--rd-accent)]" style={{ color: 'var(--rd-text)' }}>
                              {rel.title}
                            </h4>
                            {rel.publishedAt && (
                              <div className="mt-1.5 flex items-center gap-1 text-[12px]" style={muted}>
                                <Calendar className="h-3 w-3" />
                                {formatDate(rel.publishedAt)}
                              </div>
                            )}
                          </Link>
                        ))
                      : relatedMock.map((rel) => (
                          <Link key={rel.slug} href={`/resources/${rel.slug}`} className="rd-card rd-card-light group block p-4">
                            <span className="font-mono text-[12px]" style={{ color: 'var(--rd-accent)' }}>{rel.category}</span>
                            <h4 className="mt-1 text-[14px] font-medium leading-snug transition-colors group-hover:text-[color:var(--rd-accent)]" style={{ color: 'var(--rd-text)' }}>
                              {rel.title}
                            </h4>
                            <div className="mt-1.5 flex items-center gap-1 text-[12px]" style={muted}>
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
          <article className="order-1 min-w-0 max-w-[760px] lg:order-2">
            {hasPortableTextBody ? (
              <div className="rd-prose">
                <PortableText value={post.body as Parameters<typeof PortableText>[0]['value']} components={portableTextComponents} />
              </div>
            ) : hasMarkdownContent ? (
              <>
                {/* First half of content */}
                <div className="rd-prose">
                  <ContentRenderer content={firstHalf} />
                </div>

                {/* Mid-Article CTA (outside .rd-prose so button styles are not overridden) */}
                <div className="my-12 flex flex-col gap-3 rounded-[20px] p-6 md:p-8" style={{ background: 'var(--rd-paper)', boxShadow: '0 0 0 1px var(--rd-line) inset' }}>
                  <h3 className="rd-h3">Ready to fix your systems?</h3>
                  <p className="rd-body max-w-lg" style={{ color: 'var(--rd-text-2)' }}>
                    Get a free assessment of your current stack and a roadmap for where to go next.
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-4">
                    <Link href="/tools/ai-readiness-assessment" className="rd-btn rd-btn-primary">
                      Get a Free Assessment
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link href="/contact" className="text-[14px] font-medium underline underline-offset-4 transition-colors hover:text-[color:var(--rd-accent)]" style={{ color: 'var(--rd-text-2)' }}>
                      Or book a call
                    </Link>
                  </div>
                </div>

                {/* Second half of content */}
                <div className="rd-prose">
                  <ContentRenderer content={secondHalf} />
                </div>
              </>
            ) : (
              <p className="rd-body" style={{ color: 'var(--rd-text-2)' }}>No content available for this article.</p>
            )}
          </article>
        </div>
      </section>

      {/* Related Articles Grid */}
      {hasRelated && (
        <section className="rd rd-paper py-20 md:py-24">
          <div className="rd-container flex flex-col gap-10">
            <div className="flex flex-col gap-5">
              <span className="rd-kicker">
                <span className="rd-shard" aria-hidden="true" />
                Keep reading
              </span>
              <h2 className="rd-h2">Related Articles</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {relatedSanity.length > 0
                ? relatedSanity.map((rel) => {
                    const relImage = rel.image
                      ? urlFor(rel.image).width(800).height(500).url()
                      : null
                    return (
                      <Link key={rel._id} href={`/resources/${rel.slug.current}`} className="rd-card rd-card-light group flex flex-col overflow-hidden">
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-[16px]" style={{ background: 'var(--rd-paper)' }}>
                          {relImage && (
                            <Image
                              src={relImage}
                              alt={rel.title}
                              fill
                              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            />
                          )}
                        </div>
                        <div className="flex flex-1 flex-col gap-2 p-6">
                          <h3 className="rd-h3 transition-colors duration-500 group-hover:text-[color:var(--rd-accent)]">{rel.title}</h3>
                          {rel.publishedAt && (
                            <div className="flex items-center gap-1 text-[13px]" style={muted}>
                              <Calendar className="h-3 w-3" />
                              {formatDate(rel.publishedAt)}
                            </div>
                          )}
                        </div>
                      </Link>
                    )
                  })
                : relatedMock.map((rel) => (
                    <Link key={rel.slug} href={`/resources/${rel.slug}`} className="rd-card rd-card-light group flex flex-col overflow-hidden">
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-[16px]" style={{ background: 'var(--rd-paper)' }}>
                        {rel.image && (
                          <Image
                            src={rel.image}
                            alt={rel.title}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          />
                        )}
                      </div>
                      <div className="flex flex-1 flex-col gap-2 p-6">
                        <span className="font-mono text-[12px]" style={{ color: 'var(--rd-accent)' }}>{rel.category}</span>
                        <h3 className="rd-h3 transition-colors duration-500 group-hover:text-[color:var(--rd-accent)]">{rel.title}</h3>
                        <p className="rd-body flex-1" style={{ color: 'var(--rd-text-2)' }}>
                          {rel.description}
                        </p>
                        <div className="mt-1 flex items-center gap-1 text-[13px]" style={muted}>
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

      {/* Bottom CTA Banner */}
      <CtaBand
        title="Looking to upgrade your systems?"
        text="It starts with a conversation. Get a free assessment and a clear plan."
        action={<CtaLink href="/tools/ai-readiness-assessment">Get an Assessment</CtaLink>}
        secondary={{ label: 'Book a Call', href: '/contact' }}
      />

      {/* Sticky Bottom Bar */}
      <StickyBottomBar />
    </>
  )
}

/* ─── Sticky bottom CTA bar ─── */
function StickyBottomBar() {
  return (
    <div
      className="rd rd-dark fixed right-0 bottom-0 left-0 z-40 border-t py-3"
      style={{ background: 'rgba(13,11,26,0.94)', borderColor: 'var(--rd-line-dark)', backdropFilter: 'blur(10px)' }}
    >
      <div className="rd-container flex items-center justify-between gap-4">
        <div className="hidden sm:block">
          <p className="text-[14px] font-medium text-white">
            Need help with your systems?
          </p>
          <p className="text-[13px]" style={{ color: 'var(--rd-on-dark-3)' }}>
            {'Free assessment \u2014 no commitment required'}
          </p>
        </div>
        <div className="flex w-full items-center gap-3 sm:w-auto">
          <Link href="/tools/ai-readiness-assessment" className="rd-btn rd-btn-primary rd-btn-sm flex-1 sm:flex-none">
            Get an Assessment <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/contact" className="rd-btn rd-btn-ghost rd-btn-sm hidden sm:inline-flex">
            Book a Call
          </Link>
        </div>
      </div>
    </div>
  )
}
