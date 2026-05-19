import type { PortableTextBlock } from "next-sanity"

export type SanityImage = {
  _type: "image"
  asset: { _ref: string; _type: "reference" }
  alt?: string
  hotspot?: { x: number; y: number; height: number; width: number }
}

export type SanitySlug = {
  _type: "slug"
  current: string
}

export type SanitySeo = {
  title?: string
  description?: string
  ogImage?: SanityImage
}

export type HeroSection = {
  _type: "heroSection"
  _key: string
  headline: string
  subheadline?: string
  ctaText?: string
  ctaUrl?: string
  image: SanityImage
  eyebrowText?: string
}

export type MarqueeBar = {
  _type: "marqueeBar"
  _key: string
  items: string[]
}

export type AtelierIntro = {
  _type: "atelierIntro"
  _key: string
  headline: string
  body: string
  image: SanityImage
}

export type CategoryFeature = {
  _type: "categoryFeature"
  _key: string
  label: string
  headline: string
  image: SanityImage
  collectionHandle: string
  ctaText: string
  backgroundColor?: "sage" | "ivory"
}

export type FeaturedProducts = {
  _type: "featuredProducts"
  _key: string
  headline: string
  productHandles: string[]
}

export type BrandWall = {
  _type: "brandWall"
  _key: string
  headline: string
  showProductCounts?: boolean
}

export type CtaBand = {
  _type: "ctaBand"
  _key: string
  headline: string
  subheadline?: string
  ctaText: string
  ctaUrl: string
  backgroundColor?: "ink" | "moss" | "sage"
}

export type HomeSection =
  | HeroSection
  | MarqueeBar
  | AtelierIntro
  | CategoryFeature
  | FeaturedProducts
  | BrandWall
  | CtaBand

export type SanityHomePage = {
  sections: HomeSection[]
}

export type SanityJournalPost = {
  _id: string
  title: string
  slug: SanitySlug
  coverImage: SanityImage
  excerpt?: string
  body: PortableTextBlock[]
  publishedAt: string
  relatedProductHandles?: string[]
  seo?: SanitySeo
}

export type SanityBrandPage = {
  _id: string
  name: string
  logo?: SanityImage
  blurb?: string
  shopifyCollectionHandle: string
  featured?: boolean
}

export type SanityFaqItem = {
  _id: string
  question: string
  answer: PortableTextBlock[]
  order?: number
}

export type SanityAboutPage = {
  headline: string
  subheadline?: string
  storyBlocks: PortableTextBlock[]
  partnerBrands?: SanityBrandPage[]
}

export type SanitySettings = {
  announcementBar?: string
  freeDeliveryThreshold?: number
  socialLinks?: {
    instagram?: string
    tiktok?: string
    facebook?: string
    whatsapp?: string
  }
  footerCopy?: string
  defaultSEO?: SanitySeo
}
