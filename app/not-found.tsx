import Link from "next/link"

export default function NotFound() {
  return (
    <div className="min-h-[80dvh] flex flex-col items-center justify-center text-center px-6">
      <p className="text-label text-ink/30 mb-4">PAGE NOT FOUND</p>
      <h1
        className="font-display font-bold text-ink/[0.06] leading-none select-none mb-8"
        style={{ fontSize: "clamp(8rem, 25vw, 20rem)", letterSpacing: "-0.04em" }}
        aria-hidden="true"
      >
        404
      </h1>
      <p className="font-editorial text-xl italic text-ink/50 mb-8 -mt-4">
        This page seems to have wandered off.
      </p>
      <Link
        href="/shop"
        className="inline-flex items-center gap-2 bg-lime text-ink text-label font-bold px-8 py-4 rounded-sm hover:opacity-90 transition-opacity"
      >
        Return to Shop →
      </Link>
    </div>
  )
}
