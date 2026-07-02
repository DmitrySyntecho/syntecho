import { sanityClient } from '@/lib/sanity/client'

/* ─── SEO sub-type ─── */
export interface SanitySeo {
  metaTitle: string | null
  metaDescription: string | null
  canonicalUrl: string | null
  robotsDirective: string | null
  openGraphTitle: string | null
  openGraphDescription: string | null
  openGraphImage: {
    asset: { _ref: string; _type: string }
  } | null
}

/* ─── Related post (compact projection) ─── */
export interface SanityRelatedPost {
  _id: string
  title: string
  slug: { current: string }
  publishedAt: string
  image: {
    asset: { _ref: string; _type: string }
  } | null
}

/* ─── Full post ─── */
export interface SanityPost {
  _id: string
  title: string
  slug: { current: string }
  publishedAt: string
  image: {
    asset: { _ref: string; _type: string }
  } | null
  body: unknown[]
  seo: SanitySeo | null
  relatedPosts: SanityRelatedPost[] | null
}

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

export async function getAllPosts(): Promise<SanityPost[]> {
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) return []
  return sanityClient.fetch(
    `*[_type == "post"] | order(publishedAt desc) { ${postFields} }`,
    {},
    { next: { tags: ['posts'] } }
  )
}

export async function getPostBySlug(slug: string): Promise<SanityPost | null> {
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) return null
  return sanityClient.fetch(
    `*[_type == "post" && slug.current == $slug][0] { ${postFields} }`,
    { slug },
    { next: { tags: ['posts'] } }
  )
}
