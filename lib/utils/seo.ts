import type { Metadata } from "next"

type SeoInput = {
  title: string
  description?: string
  image?: string
  noIndex?: boolean
}

export function generateSEO({
  title,
  description,
  image,
  noIndex = false,
}: SeoInput): Metadata {
  return {
    title,
    description,
    robots: noIndex ? "noindex, nofollow" : undefined,
    openGraph: {
      title,
      description,
      images: image ? [{ url: image }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [image] : undefined,
    },
  }
}
