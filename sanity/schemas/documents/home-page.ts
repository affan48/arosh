import { defineType, defineField } from "sanity"

export const homePageSchema = defineType({
  name: "homePage",
  title: "Home Page",
  type: "document",
  fields: [
    defineField({
      name: "sections",
      title: "Sections",
      type: "array",
      of: [
        { type: "heroSection" },
        { type: "marqueeBar" },
        { type: "atelierIntro" },
        { type: "categoryFeature" },
        { type: "featuredProducts" },
        { type: "brandWall" },
        { type: "ctaBand" },
      ],
    }),
  ],
})
