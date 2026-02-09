import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, ArrowLeft, Clock, Calendar } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'
import { posts, getPostBySlug, getRelatedPosts, type BlogPost } from '@/lib/blog-data'

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return { title: 'Not Found' }
  return {
    title: `${post.title} | Syntheco Resources`,
    description: post.description,
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()

  const related = getRelatedPosts(post)

  // Parse markdown-like content into sections for mid-article CTA insertion
  const contentSections = post.content.trim().split('\n\n')
  const midPoint = Math.floor(contentSections.length / 2)
  const firstHalf = contentSections.slice(0, midPoint).join('\n\n')
  const secondHalf = contentSections.slice(midPoint).join('\n\n')

  return (
    <>
      {/* Hero Image Banner */}
      <section className="relative h-[320px] overflow-hidden md:h-[420px]">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="absolute inset-0 flex items-end">
          <div className="mx-auto w-full max-w-7xl px-6 pb-8">
            <FadeIn>
              <Link
                href="/resources"
                className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-foreground/70 transition-colors hover:text-foreground"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to Resources
              </Link>
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                  {post.category}
                </span>
                {post.industry && (
                  <span className="text-sm text-foreground/60">{post.industry}</span>
                )}
              </div>
              <h1 className="mt-3 max-w-3xl text-3xl font-bold leading-tight tracking-tight text-foreground md:text-4xl lg:text-5xl text-balance">
                {post.title}
              </h1>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Content + Sidebar */}
      <section className="relative py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col gap-12 lg:flex-row">
            {/* Left Sidebar */}
            <aside className="order-2 w-full shrink-0 lg:order-1 lg:w-64 xl:w-72">
              <div className="lg:sticky lg:top-24">
                {/* Article Meta */}
                <div className="mb-6 rounded-xl border border-border/50 bg-card p-5">
                  <div className="flex items-center gap-2 text-sm text-foreground/60">
                    <Calendar className="h-4 w-4" />
                    {post.publishedAt}
                  </div>
                  {post.updatedAt !== post.publishedAt && (
                    <div className="mt-1 text-xs text-foreground/40">
                      Updated {post.updatedAt}
                    </div>
                  )}
                  <div className="mt-2 flex items-center gap-2 text-sm text-foreground/60">
                    <Clock className="h-4 w-4" />
                    {post.readTime}
                  </div>
                  <div className="mt-3 border-t border-border/50 pt-3 text-sm font-medium text-foreground/80">
                    {post.author}
                  </div>
                </div>

                {/* Sidebar CTA */}
                <div className="mb-6 rounded-xl bg-primary p-5 text-primary-foreground">
                  <h3 className="text-base font-bold">Get a Free Assessment</h3>
                  <p className="mt-2 text-sm leading-relaxed text-primary-foreground/80">
                    See how your systems stack up and where to improve.
                  </p>
                  <Link
                    href="/assessment"
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-primary-foreground px-4 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary-foreground/90"
                  >
                    Start Now <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                {/* Related Posts */}
                {related.length > 0 && (
                  <div>
                    <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-foreground/50">
                      Related Articles
                    </h3>
                    <div className="space-y-3">
                      {related.map((rel) => (
                        <Link
                          key={rel.slug}
                          href={`/resources/${rel.slug}`}
                          className="group block rounded-lg border border-border/50 bg-card p-3 transition-colors hover:border-primary/30"
                        >
                          <span className="text-xs font-medium text-primary">{rel.category}</span>
                          <h4 className="mt-1 text-sm font-medium leading-snug text-foreground/80 group-hover:text-foreground">
                            {rel.title}
                          </h4>
                          <div className="mt-1 flex items-center gap-1 text-xs text-foreground/40">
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
              {/* First half of content */}
              <div className="prose-custom">
                <ContentRenderer content={firstHalf} />
              </div>

              {/* Mid-Article CTA */}
              <div className="my-10 rounded-2xl border border-primary/30 bg-primary/5 p-6 md:p-8">
                <h3 className="text-xl font-bold text-foreground">
                  Ready to fix your systems?
                </h3>
                <p className="mt-2 max-w-lg leading-relaxed text-foreground/60">
                  Get a free assessment of your current stack and a roadmap for where to go next.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-4">
                  <Link
                    href="/assessment"
                    className="group inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90"
                  >
                    Get a Free Assessment <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    href="/contact"
                    className="text-sm font-medium text-foreground/60 underline decoration-foreground/20 underline-offset-4 transition-colors hover:text-foreground"
                  >
                    Or book a call
                  </Link>
                </div>
              </div>

              {/* Second half of content */}
              <div className="prose-custom">
                <ContentRenderer content={secondHalf} />
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="relative py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="rounded-2xl bg-primary p-8 md:p-12">
            <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
              <div>
                <h2 className="text-2xl font-bold text-primary-foreground md:text-3xl text-balance">
                  Looking to upgrade your systems?
                </h2>
                <p className="mt-2 max-w-lg text-primary-foreground/80">
                  It starts with a conversation. Get a free assessment and a clear plan.
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                <Link
                  href="/assessment"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary-foreground px-6 py-3.5 text-sm font-semibold text-primary transition-colors hover:bg-primary-foreground/90"
                >
                  Get an Assessment <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-primary-foreground/30 px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
                >
                  Book a Call
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Articles Grid */}
      {related.length > 0 && (
        <section className="relative pb-24">
          <div className="mx-auto max-w-7xl px-6">
            <h2 className="mb-8 text-2xl font-bold text-foreground">Related Articles</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/resources/${rel.slug}`}
                  className="card-glow group flex flex-col overflow-hidden rounded-2xl border border-border/50 bg-card"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={rel.image}
                      alt={rel.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <span className="mb-1 text-xs font-semibold uppercase tracking-wider text-primary">{rel.category}</span>
                    <h3 className="text-base font-semibold leading-snug text-foreground">{rel.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-foreground/60">{rel.description}</p>
                    <div className="mt-3 flex items-center gap-1 text-xs text-foreground/40">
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
    </>
  )
}

function ContentRenderer({ content }: { content: string }) {
  const lines = content.split('\n')
  const elements: React.ReactNode[] = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i]

    // Headings
    if (line.startsWith('## ')) {
      const text = line.replace('## ', '')
      const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
      elements.push(
        <h2 key={`h2-${i}`} id={id}>{text}</h2>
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

    // Unordered list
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

    // Ordered list
    if (/^\d+\.\s/.test(line)) {
      const listItems: string[] = []
      while (i < lines.length && /^\d+\.\s/.test(lines[i])) {
        listItems.push(lines[i].replace(/^\d+\.\s/, ''))
        i++
      }
      elements.push(
        <ol key={`ol-${i}`}>
          {listItems.map((item, idx) => (
            <li key={idx} dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(item) }} />
          ))}
        </ol>
      )
      continue
    }

    // Empty lines (skip)
    if (line.trim() === '') {
      i++
      continue
    }

    // Paragraph
    elements.push(
      <p key={`p-${i}`} dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(line) }} />
    )
    i++
  }

  return <>{elements}</>
}

function formatInlineMarkdown(text: string): string {
  // Bold
  let result = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
  // Italic
  result = result.replace(/\*(.*?)\*/g, '<em>$1</em>')
  // Inline code
  result = result.replace(/`(.*?)`/g, '<code>$1</code>')
  return result
}
