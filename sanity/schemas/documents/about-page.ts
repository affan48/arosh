import { defineType, defineField } from "sanity"

export const aboutPageSchema = defineType({
  name: "aboutPage",
  title: "About Page",
  type: "document",
  fields: [
    defineField({ name: "headline", type: "string", title: "Headline" }),
    defineField({ name: "subheadline", type: "string", title: "Subheadline (italic)" }),
    defineField({ name: "storyBlocks", type: "array", title: "Story Content", of: [{ type: "block" }, { type: "image", options: { hotspot: true } }] }),
    defineField({
      name: "partnerBrands",
      type: "array",
      title: "Partner Brands",
      of: [{ type: "reference", to: [{ type: "brandPage" }] }],
    }),
  ],
  preview: { prepare: () => ({ title: "About Page" }) },
})
