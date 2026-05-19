import { defineType, defineField } from "sanity"

export const brandPageSchema = defineType({
  name: "brandPage",
  title: "Brand Page",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", title: "Brand Name", validation: (r) => r.required() }),
    defineField({ name: "logo", type: "image", title: "Logo", options: { hotspot: true } }),
    defineField({ name: "blurb", type: "text", title: "Short Description", rows: 3 }),
    defineField({ name: "shopifyCollectionHandle", type: "string", title: "Shopify Collection Handle", description: "e.g. charlotte-tilbury", validation: (r) => r.required() }),
    defineField({ name: "featured", type: "boolean", title: "Featured on homepage?" }),
  ],
  preview: { select: { title: "name", media: "logo" } },
})
