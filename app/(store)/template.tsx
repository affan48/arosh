"use client"

import { motion, useReducedMotion } from "framer-motion"

export default function StoreTemplate({
  children,
}: {
  children: React.ReactNode
}) {
  const shouldReduce = useReducedMotion()

  if (shouldReduce) return <>{children}</>

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  )
}
