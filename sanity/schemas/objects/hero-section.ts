import { defineType, defineField } from "sanity"

export const heroSectionSchema = defineType({
  name: "heroSection",
  title: "Hero Section",
  type: "object",
  fields: [
    defineField({ name: "eyebrowText", type: "string", title: "Eyebrow Label" }),
    defineField({ name: "headline", type: "string", title: "Headline", validation: (r) => r.required() }),
    defineField({ name: "subheadline", type: "string", title: "Subheadline (italic)" }),
    defineField({ name: "ctaText", type: "string", title: "CTA Button Text" }),
    defineField({ name: "ctaUrl", type: "string", title: "CTA URL" }),
    defineField({ name: "image", type: "image", title: "Background Image", options: { hotspot: true }, validation: (r) => r.required() }),
  ],
  preview: { select: { title: "headline", media: "image" } },
})

export const marqueBarSchema = defineType({
  name: "marqueeBar",
  title: "Marquee Bar",
  type: "object",
  fields: [
    defineField({ name: "items", type: "array", title: "Items", of: [{ type: "string" }] }),
  ],
})

export const atelierIntroSchema = defineType({
  name: "atelierIntro",
  title: "Atelier Intro",
  type: "object",
  fields: [
    defineField({ name: "headline", type: "string", title: "Headline" }),
    defineField({ name: "body", type: "text", title: "Body Text" }),
    defineField({ name: "image", type: "image", title: "Image", options: { hotspot: true } }),
  ],
})

export const categoryFeatureSchema = defineType({
  name: "categoryFeature",
  title: "Category Feature",
  type: "object",
  fields: [
    defineField({ name: "label", type: "string", title: "Eyebrow Label" }),
    defineField({ name: "headline", type: "string", title: "Headline" }),
    defineField({ name: "image", type: "image", title: "Image", options: { hotspot: true } }),
    defineField({ name: "collectionHandle", type: "string", title: "Shopify Collection Handle" }),
    defineField({ name: "ctaText", type: "string", title: "CTA Text", initialValue: "Explore +" }),
    defineField({ name: "backgroundColor", type: "string", title: "Background Color", options: { list: [{ title: "Sage", value: "sage" }, { title: "Ivory", value: "ivory" }] } }),
  ],
  preview: { select: { title: "headline", media: "image" } },
})

export const featuredProductsSchema = defineType({
  name: "featuredProducts",
  title: "Featured Products",
  type: "object",
  fields: [
    defineField({ name: "headline", type: "string", title: "Section Headline" }),
    defineField({ name: "productHandles", type: "array", title: "Shopify Product Handles", of: [{ type: "string" }] }),
  ],
})

export const brandWallSchema = defineType({
  name: "brandWall",
  title: "Brand Wall",
  type: "object",
  fields: [
    defineField({ name: "headline", type: "string", title: "Headline" }),
    defineField({ name: "showProductCounts", type: "boolean", title: "Show product counts?" }),
  ],
})

export const ctaBandSchema = defineType({
  name: "ctaBand",
  title: "CTA Band",
  type: "object",
  fields: [
    defineField({ name: "headline", type: "string", title: "Headline" }),
    defineField({ name: "subheadline", type: "string", title: "Subheadline (italic)" }),
    defineField({ name: "ctaText", type: "string", title: "CTA Text" }),
    defineField({ name: "ctaUrl", type: "string", title: "CTA URL" }),
    defineField({ name: "backgroundColor", type: "string", title: "Background", options: { list: [{ title: "Ink (dark)", value: "ink" }, { title: "Moss (green)", value: "moss" }, { title: "Sage", value: "sage" }] }, initialValue: "ink" }),
  ],
})
