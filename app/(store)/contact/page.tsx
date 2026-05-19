import { getFaqItems } from "@/lib/sanity/queries"
import { ContactForm } from "@/components/ui/contact-form"
import { FaqAccordion } from "@/components/ui/faq-accordion"
import { generateSEO } from "@/lib/utils/seo"

export const revalidate = 3600
export const metadata = generateSEO({
  title: "Contact",
  description: "Get in touch with Aroosh Cosmetics. We're here to help.",
})

export default async function ContactPage() {
  const faqItems = await getFaqItems().catch(() => [])

  return (
    <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-12">
      <div className="mb-12">
        <p className="text-label text-ink/40 mb-2">GET IN TOUCH</p>
        <h1 className="text-display-l font-display font-bold text-ink tracking-[-0.02em] leading-tight">
          Contact Us
        </h1>
      </div>

      <div className="grid md:grid-cols-2 gap-14 md:gap-20">
        {/* FAQ */}
        <div>
          <h2 className="text-h2 font-display font-bold text-ink mb-8">
            Frequently Asked Questions
          </h2>
          {faqItems.length === 0 ? (
            <div className="flex flex-col gap-4">
              {[
                { q: "How long does delivery take?", a: "We aim to deliver within 3-5 business days across Pakistan. Karachi typically receives orders within 1-2 days." },
                { q: "Is Cash on Delivery available?", a: "Yes! COD is our primary payment method. Your order will be confirmed by our team before dispatch." },
                { q: "Are your products authentic?", a: "Absolutely. We source all products directly from authorised distributors. Every product is 100% authentic and imported." },
                { q: "Can I return a product?", a: "We accept returns within 7 days if the product is unused and in original packaging. Please contact us to initiate a return." },
              ].map((item) => (
                <FaqAccordion key={item.q} question={item.q} answer={item.a} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {faqItems.map((item) => (
                <FaqAccordion key={item._id} question={item.question} answer={item.question} />
              ))}
            </div>
          )}
        </div>

        {/* Form */}
        <div>
          <h2 className="text-h2 font-display font-bold text-ink mb-8">Say Hello</h2>
          <ContactForm />
        </div>
      </div>
    </div>
  )
}
