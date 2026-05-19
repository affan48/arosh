import { defineType, defineField } from "sanity"

export const journalPostSchema = defineType({
  name: "journalPost",
  title: "Journal Post",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", title: "Title", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", title: "Slug", options: { source: "title" }, validation: (r) => r.required() }),
    defineField({ name: "coverImage", type: "image", title: "Cover Image", options: { hotspot: true }, fields: [defineField({ name: "alt", type: "string", title: "Alt text" })] }),
    defineField({ name: "excerpt", type: "text", title: "Excerpt", rows: 3 }),
    defineField({ name: "body", type: "array", title: "Body", of: [{ type: "block" }, { type: "image", options: { hotspot: true } }] }),
    defineField({ name: "publishedAt", type: "datetime", title: "Published At" }),
    defineField({ name: "relatedProductHandles", type: "array", title: "Related Product Handles (Shopify)", of: [{ type: "string" }] }),
  ],
  orderings: [{ title: "Published Date (Newest)", name: "publishedAtDesc", by: [{ field: "publishedAt", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "publishedAt", media: "coverImage" } },
})
