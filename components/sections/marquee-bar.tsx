"use client"

import { useState } from "react"
import { cn } from "@/lib/utils/cn"

type Props = {
  items: string[]
}

export function MarqueeBar({ items }: Props) {
  const [paused, setPaused] = useState(false)
  const content = items.join("  •  ")

  return (
    <div
      className="bg-lime text-ink overflow-hidden py-2.5 cursor-default"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Announcements"
    >
      <div
        className={cn("flex whitespace-nowrap")}
        style={{
          animation: `marquee 22s linear infinite`,
          animationPlayState: paused ? "paused" : "running",
          willChange: "transform",
        }}
      >
        {/* Two copies for seamless loop */}
        <span className="text-label font-bold pr-8 inline-block">{content}</span>
        <span className="text-label font-bold pr-8 inline-block" aria-hidden="true">{content}</span>
      </div>
    </div>
  )
}
