import { defineType, defineField } from "sanity"

export const faqItemSchema = defineType({
  name: "faqItem",
  title: "FAQ Item",
  type: "document",
  fields: [
    defineField({ name: "question", type: "string", title: "Question", validation: (r) => r.required() }),
    defineField({ name: "answer", type: "array", title: "Answer", of: [{ type: "block" }] }),
    defineField({ name: "order", type: "number", title: "Order (lower = first)" }),
  ],
  preview: { select: { title: "question" } },
})
