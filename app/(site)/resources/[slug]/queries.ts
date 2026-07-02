import { sanityClient } from '@/lib/sanity/client'
import type { SanityPost } from '../queries'

export type { SanityPost }

const postFields = `
  _id,
  title,
  slug,
  publishedAt,
  image,
  body,
  seo->{
    metaTitle,
    metaDescription,
    canonicalUrl,
    robotsDirective,
    openGraphTitle,
    openGraphDescription,
    openGraphImage
  },
  relatedPosts[]->{
    _id,
    title,
    slug,
    publishedAt,
    image
  }
`

export async function getPostBySlug(slug: string): Promise<SanityPost | null> {
  return sanityClient.fetch(
    `*[_type == "post" && slug.current == $slug][0] { ${postFields} }`,
    { slug },
    { next: { tags: ['posts'] } }
  )
}

export async function getAllPostSlugs(): Promise<{ slug: { current: string } }[]> {
  return sanityClient.fetch(
    `*[_type == "post"] { slug }`,
    {},
    { next: { tags: ['posts'] } }
  )
}
