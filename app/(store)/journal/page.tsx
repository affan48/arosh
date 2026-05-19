import Image from "next/image"
import Link from "next/link"
import { getJournalPosts } from "@/lib/sanity/queries"
import { sanityImageUrl } from "@/lib/sanity/image"
import { generateSEO } from "@/lib/utils/seo"

export const revalidate = 3600
export const metadata = generateSEO({
  title: "Journal",
  description: "Beauty guides, brand stories, and new arrivals from Aroosh Cosmetics.",
})

export default async function JournalPage() {
  const posts = await getJournalPosts().catch(() => [])

  return (
    <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-12">
      <div className="mb-12">
        <p className="text-label text-ink/40 mb-2">BEAUTY & BEYOND</p>
        <h1 className="text-display-l font-display font-bold text-ink tracking-[-0.02em] leading-tight">
          Journal
        </h1>
      </div>

      {posts.length === 0 ? (
        <div className="py-24 text-center">
          <p className="text-ink/40 font-editorial italic text-xl">Coming soon.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {posts.map((post) => {
            const imgUrl = sanityImageUrl(post.coverImage, { width: 800 })
            return (
              <article key={post._id}>
                <Link href={`/journal/${post.slug.current}`} className="group block" data-cursor="link">
                  <div className="relative aspect-[16/10] overflow-hidden bg-ivory mb-5">
                    <Image
                      src={imgUrl}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="text-label text-ink/40 mb-2">
                    {new Date(post.publishedAt).toLocaleDateString("en-PK", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                  <h2 className="text-h2 font-display font-bold text-ink tracking-[-0.01em] leading-tight mb-3 group-hover:text-moss transition-colors">
                    {post.title}
                  </h2>
                  {post.excerpt && (
                    <p className="text-sm text-ink/60 line-clamp-2">{post.excerpt}</p>
                  )}
                </Link>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}
