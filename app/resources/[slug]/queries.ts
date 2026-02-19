import { sanityClient } from '@/lib/sanity/client'
import type { SanityPost } from '../queries'

const postFields = `
  _id,
  title,
  slug,
  publishedAt,
  image,
  body
`

export async function getPostBySlug(slug: string): Promise<SanityPost | null> {
  return sanityClient.fetch(
    `*[_type == "post" && slug.current == $slug][0] { ${postFields} }`,
    { slug }
  )
}

export async function getAllPostSlugs(): Promise<{ slug: { current: string } }[]> {
  return sanityClient.fetch(
    `*[_type == "post"] { slug }`
  )
}
