"use client"

import dynamic from "next/dynamic"
import config from "@/sanity/studio.config"

const NextStudio = dynamic(
  () => import("next-sanity/studio").then((mod) => mod.NextStudio),
  {
    ssr: false,
    loading: () => (
      <div className="fixed inset-0 bg-[#101112] flex items-center justify-center">
        <p className="text-white/40 text-sm font-mono">Loading Studio...</p>
      </div>
    ),
  }
)

export default function StudioPage() {
  return <NextStudio config={config} />
}
