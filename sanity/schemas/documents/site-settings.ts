import { defineType, defineField } from "sanity"

export const siteSettingsSchema = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({
      name: "announcementBar",
      type: "string",
      title: "Announcement Bar",
      description: "Separate items with | e.g. FREE DELIVERY OVER Rs. 5000 | NEW ARRIVALS | COD AVAILABLE",
    }),
    defineField({ name: "freeDeliveryThreshold", type: "number", title: "Free Delivery Threshold (PKR)" }),
    defineField({
      name: "socialLinks",
      type: "object",
      title: "Social Links",
      fields: [
        defineField({ name: "instagram", type: "url", title: "Instagram" }),
        defineField({ name: "tiktok", type: "url", title: "TikTok" }),
        defineField({ name: "facebook", type: "url", title: "Facebook" }),
        defineField({ name: "whatsapp", type: "string", title: "WhatsApp Number" }),
      ],
    }),
    defineField({ name: "footerCopy", type: "text", title: "Footer Copy", rows: 2 }),
  ],
  preview: { prepare: () => ({ title: "Site Settings" }) },
})
