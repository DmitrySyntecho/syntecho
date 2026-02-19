import { sanityClient } from '@/lib/sanity/client'

export interface SanityPost {
  _id: string
  title: string
  slug: { current: string }
  publishedAt: string
  image: {
    asset: {
      _ref: string
      _type: string
    }
  } | null
  body: unknown[]
}

const postFields = `
  _id,
  title,
  slug,
  publishedAt,
  image,
  body
`

export async function getAllPosts(): Promise<SanityPost[]> {
  return sanityClient.fetch(
    `*[_type == "post"] | order(publishedAt desc) { ${postFields} }`
  )
}

export async function getPostBySlug(slug: string): Promise<SanityPost | null> {
  return sanityClient.fetch(
    `*[_type == "post" && slug.current == $slug][0] { ${postFields} }`,
    { slug }
  )
}
