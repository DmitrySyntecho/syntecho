import type { Metadata } from 'next'
import { getAllPosts, type SanityPost } from './queries'
import { urlFor } from '@/lib/sanity/image'
import { ResourcesContent } from './resources-content'
import { type BlogPost, posts as mockPosts } from '@/lib/blog-data'

export const metadata: Metadata = {
  title: 'Resources & Insights | Software Development Blog | Syntecho',
  description: 'Read the latest insights on custom software development, IT consulting, AI, and digital transformation from the experts at Syntecho.'s blog for expert insights on software development, AI, cloud migration, and digital transformation strategies.',
  alternates: {
    canonical: '/resources',
  },
  openGraph: {
    title: 'Resources & Insights | Software Development Blog | Syntecho',
    description: 'Read the latest insights on custom software development, IT consulting, AI, and digital transformation from the experts at Syntecho.'s blog for expert insights on software development, AI, cloud migration, and digital transformation strategies.',
    type: 'website',
    url: 'https://www.syntecho.com/resources',
  },
}

function formatDate(isoDate: string): string {
  const date = new Date(isoDate)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

function sanityPostToBlogPost(sanityPost: SanityPost): BlogPost {
  const slug = sanityPost.slug.current

  // Try to find a matching mock post for fallback fields
  const mockPost = mockPosts.find((p) => p.slug === slug)

  return {
    slug,
    title: sanityPost.title,
    description: mockPost?.description ?? 'Read this article to learn more.',
    category: mockPost?.category ?? 'Guides',
    image: sanityPost.image
      ? urlFor(sanityPost.image).width(800).height(500).url()
      : (mockPost?.image ?? '/images/blog/default.jpg'),
    readTime: mockPost?.readTime ?? '5 min read',
    publishedAt: sanityPost.publishedAt
      ? formatDate(sanityPost.publishedAt)
      : (mockPost?.publishedAt ?? 'January 1, 2026'),
    updatedAt: mockPost?.updatedAt ?? (sanityPost.publishedAt ? formatDate(sanityPost.publishedAt) : 'January 1, 2026'),
    author: mockPost?.author ?? 'Syntecho Engineering',
    featured: mockPost?.featured ?? false,
    industry: mockPost?.industry ?? null,
    content: mockPost?.content ?? '',
    relatedSlugs: mockPost?.relatedSlugs ?? [],
  }
}

export default async function ResourcesPage() {
  let blogPosts: BlogPost[]

  try {
    const sanityPosts = await getAllPosts()

    if (sanityPosts && sanityPosts.length > 0) {
      blogPosts = sanityPosts.map(sanityPostToBlogPost)
    } else {
      // Fallback to mock data if Sanity returns nothing
      blogPosts = mockPosts
    }
  } catch {
    // Fallback to mock data on error
    blogPosts = mockPosts
  }

  // For now, featured = first 3 posts (since 'featured' field isn't in Sanity yet)
  const featuredPosts = blogPosts.filter((p) => p.featured).length > 0
    ? blogPosts.filter((p) => p.featured)
    : blogPosts.slice(0, 3)

  return <ResourcesContent allPosts={blogPosts} featuredPosts={featuredPosts} />
}
