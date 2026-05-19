import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { PortableText } from "next-sanity"
import { getJournalPost } from "@/lib/sanity/queries"
import { sanityImageUrl } from "@/lib/sanity/image"
import { generateSEO } from "@/lib/utils/seo"

export const revalidate = 3600

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const post = await getJournalPost(slug).catch(() => null)
  if (!post) return {}
  return generateSEO({
    title: post.seo?.title ?? post.title,
    description: post.seo?.description ?? post.excerpt,
  })
}

export default async function JournalPostPage({ params }: Props) {
  const { slug } = await params
  const post = await getJournalPost(slug).catch(() => null)
  if (!post) notFound()

  const imgUrl = sanityImageUrl(post.coverImage, { width: 1400 })

  return (
    <article className="max-w-[1440px] mx-auto px-6 md:px-10 py-12">
      {/* Back link */}
      <Link
        href="/journal"
        className="inline-flex items-center gap-2 text-label text-ink/40 hover:text-ink transition-colors mb-10"
      >
        ← Journal
      </Link>

      {/* Header */}
      <div className="max-w-3xl mb-10">
        <p className="text-label text-ink/40 mb-3">
          {new Date(post.publishedAt).toLocaleDateString("en-PK", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
        <h1 className="text-display-l font-display font-bold text-ink tracking-[-0.02em] leading-tight mb-4">
          {post.title}
        </h1>
        {post.excerpt && (
          <p className="font-editorial text-xl italic text-ink/60">{post.excerpt}</p>
        )}
      </div>

      {/* Cover image */}
      <div className="relative aspect-[16/7] overflow-hidden bg-ivory mb-12">
        <Image
          src={imgUrl}
          alt={post.title}
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
      </div>

      {/* Body */}
      <div className="max-w-3xl prose prose-lg prose-ink text-ink/80 leading-relaxed">
        {post.body && <PortableText value={post.body} />}
      </div>
    </article>
  )
}
