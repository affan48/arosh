import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"

const NewsletterSchema = z.object({
  email: z.string().email("Invalid email address"),
})

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null)
  if (!body) {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 })
  }

  const result = NewsletterSchema.safeParse(body)
  if (!result.success) {
    return NextResponse.json({ error: "Invalid email" }, { status: 422 })
  }

  /* TODO(owner): Integrate with your email marketing provider (Klaviyo, Mailchimp, etc.) */
  console.log("Newsletter signup:", result.data.email)

  return NextResponse.json({ success: true })
}
