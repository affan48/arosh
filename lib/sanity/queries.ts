import { sanityClient } from "./client"
import type {
  SanityHomePage,
  SanityJournalPost,
  SanityBrandPage,
  SanityFaqItem,
  SanityAboutPage,
  SanitySettings,
} from "./types"

const IMAGE_PROJECTION = `{
  _type,
  asset,
  alt,
  hotspot
}`

export async function getHomePage(): Promise<SanityHomePage | null> {
  return sanityClient.fetch(
    `*[_type == "homePage"][0]{
      sections[] {
        ...,
        image ${IMAGE_PROJECTION},
      }
    }`,
    {},
    { next: { tags: ["sanity", "homePage"], revalidate: 120 } }
  )
}

export async function getSiteSettings(): Promise<SanitySettings | null> {
  return sanityClient.fetch(
    `*[_type == "siteSettings"][0]`,
    {},
    { next: { tags: ["sanity", "siteSettings"], revalidate: 3600 } }
  )
}

export async function getJournalPosts(): Promise<SanityJournalPost[]> {
  return sanityClient.fetch(
    `*[_type == "journalPost"] | order(publishedAt desc) {
      _id, title, slug, coverImage ${IMAGE_PROJECTION}, excerpt, publishedAt
    }`,
    {},
    { next: { tags: ["sanity", "journalPost"], revalidate: 3600 } }
  )
}

export async function getJournalPost(slug: string): Promise<SanityJournalPost | null> {
  return sanityClient.fetch(
    `*[_type == "journalPost" && slug.current == $slug][0]{
      _id, title, slug, coverImage ${IMAGE_PROJECTION}, excerpt, body, publishedAt,
      relatedProductHandles, seo
    }`,
    { slug },
    { next: { tags: ["sanity", "journalPost", `journal-${slug}`], revalidate: 3600 } }
  )
}

export async function getBrandPages(): Promise<SanityBrandPage[]> {
  return sanityClient.fetch(
    `*[_type == "brandPage"] | order(name asc) {
      _id, name, logo ${IMAGE_PROJECTION}, blurb, shopifyCollectionHandle, featured
    }`,
    {},
    { next: { tags: ["sanity", "brandPage"], revalidate: 3600 } }
  )
}

export async function getFaqItems(): Promise<SanityFaqItem[]> {
  return sanityClient.fetch(
    `*[_type == "faqItem"] | order(order asc) {
      _id, question, answer
    }`,
    {},
    { next: { tags: ["sanity", "faqItem"], revalidate: 3600 } }
  )
}

export async function getAboutPage(): Promise<SanityAboutPage | null> {
  return sanityClient.fetch(
    `*[_type == "aboutPage"][0]{
      headline, subheadline, storyBlocks,
      partnerBrands[]->{ _id, name, logo ${IMAGE_PROJECTION}, shopifyCollectionHandle }
    }`,
    {},
    { next: { tags: ["sanity", "aboutPage"], revalidate: 3600 } }
  )
}
