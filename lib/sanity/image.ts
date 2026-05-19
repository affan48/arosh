import { createImageUrlBuilder } from "@sanity/image-url"
import { sanityClient } from "./client"

// reason: @sanity/image-url v2 uses any for the source type
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type SanityImageSource = any

const builder = createImageUrlBuilder(sanityClient)

export function sanityImage(source: SanityImageSource) {
  return builder.image(source)
}

export function sanityImageUrl(
  source: SanityImageSource,
  { width = 1200, quality = 85 }: { width?: number; quality?: number } = {}
): string {
  return sanityImage(source)
    .width(width)
    .quality(quality)
    .auto("format")
    .url()
}
