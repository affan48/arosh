"use client"

import dynamic from "next/dynamic"

const LenisProvider = dynamic(
  () => import("./lenis-provider").then((m) => m.LenisProvider),
  { ssr: false }
)

const CustomCursor = dynamic(
  () => import("./custom-cursor").then((m) => m.CustomCursor),
  { ssr: false }
)

export function AnimationShell({ children }: { children: React.ReactNode }) {
  return (
    <LenisProvider>
      <CustomCursor />
      {children}
    </LenisProvider>
  )
}
