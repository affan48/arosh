import { NextRequest, NextResponse } from "next/server"
import { revalidateTag } from "next/cache"

export async function POST(req: NextRequest) {
  const secret = req.headers.get("x-revalidate-secret")

  if (secret !== process.env.REVALIDATION_SECRET) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const body = await req.json().catch(() => ({}))
  const { type, handle } = body as { type?: string; handle?: string }

  /* Shopify webhooks */
  if (type === "products/update" || type === "products/create") {
    revalidateTag("products", "max")
    if (handle) revalidateTag(`product-${handle}`, "max")
  }
  if (type === "collections/update") {
    revalidateTag("collections", "max")
    if (handle) revalidateTag(`collection-${handle}`, "max")
  }

  /* Sanity webhooks */
  if (type?.startsWith("sanity:")) {
    const documentType = type.replace("sanity:", "")
    revalidateTag("sanity", "max")
    revalidateTag(documentType, "max")
  }

  return NextResponse.json({ revalidated: true, type })
}
