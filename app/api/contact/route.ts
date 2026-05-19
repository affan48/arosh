import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"

const ContactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
})

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null)
  if (!body) {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 })
  }

  const result = ContactSchema.safeParse(body)
  if (!result.success) {
    return NextResponse.json(
      { error: "Validation failed", issues: result.error.flatten().fieldErrors },
      { status: 422 }
    )
  }

  const { name, email, message } = result.data

  /* TODO(owner): Replace with Resend or CRM integration */
  console.log("Contact form submission:", { name, email, message })

  /* If Resend is configured, send the email */
  if (process.env.RESEND_API_KEY) {
    try {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Aroosh Cosmetics <noreply@arooshcosmetics.pk>",
          to: [process.env.CONTACT_EMAIL ?? "hello@arooshcosmetics.pk"],
          subject: `New message from ${name}`,
          text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        }),
      })
    } catch (err) {
      console.error("Failed to send email:", err)
    }
  }

  return NextResponse.json({ success: true })
}
