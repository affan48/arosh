import { defineConfig } from "sanity"
import { structureTool } from "sanity/structure"
import { visionTool } from "@sanity/vision"
import { homePageSchema } from "./schemas/documents/home-page"
import { journalPostSchema } from "./schemas/documents/journal-post"
import { brandPageSchema } from "./schemas/documents/brand-page"
import { faqItemSchema } from "./schemas/documents/faq-item"
import { aboutPageSchema } from "./schemas/documents/about-page"
import { siteSettingsSchema } from "./schemas/documents/site-settings"
import {
  heroSectionSchema,
  marqueBarSchema,
  atelierIntroSchema,
  categoryFeatureSchema,
  featuredProductsSchema,
  brandWallSchema,
  ctaBandSchema,
} from "./schemas/objects/hero-section"

export default defineConfig({
  basePath: "/studio",
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
  title: "Aroosh Cosmetics",
  schema: {
    types: [
      /* Documents */
      homePageSchema,
      journalPostSchema,
      brandPageSchema,
      faqItemSchema,
      aboutPageSchema,
      siteSettingsSchema,
      /* Objects (section modules) */
      heroSectionSchema,
      marqueBarSchema,
      atelierIntroSchema,
      categoryFeatureSchema,
      featuredProductsSchema,
      brandWallSchema,
      ctaBandSchema,
    ],
  },
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Content")
          .items([
            S.listItem().title("Home Page").child(S.document().schemaType("homePage").documentId("homePage")),
            S.listItem().title("About Page").child(S.document().schemaType("aboutPage").documentId("aboutPage")),
            S.listItem().title("Site Settings").child(S.document().schemaType("siteSettings").documentId("siteSettings")),
            S.divider(),
            S.documentTypeListItem("journalPost").title("Journal Posts"),
            S.documentTypeListItem("brandPage").title("Brand Pages"),
            S.documentTypeListItem("faqItem").title("FAQ Items"),
          ]),
    }),
    visionTool(),
  ],
})
