"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils/cn"

const Schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email"),
  message: z.string().min(10, "Message must be at least 10 characters"),
})

type FormData = z.infer<typeof Schema>

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(Schema) })

  const onSubmit = async (data: FormData) => {
    setServerError(null)
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error("Submission failed")
      setSubmitted(true)
    } catch {
      setServerError("Something went wrong. Please try again or email us directly.")
    }
  }

  const inputClass = (error?: boolean) =>
    cn(
      "w-full border rounded px-4 py-3 text-sm bg-cream text-ink placeholder:text-ink/30 focus:outline-none focus:ring-1 transition-colors",
      error ? "border-clay focus:ring-clay" : "border-line focus:border-ink focus:ring-ink"
    )

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="py-12 text-center"
        >
          <p className="text-h2 font-display font-bold text-ink mb-2">Thank you!</p>
          <p className="text-ink/60">We&apos;ll be in touch within 24 hours.</p>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-5"
          noValidate
        >
          <div>
            <label htmlFor="name" className="text-label text-ink/50 block mb-2">NAME</label>
            <input
              id="name"
              {...register("name")}
              className={inputClass(!!errors.name)}
              placeholder="Your name"
              autoComplete="name"
            />
            {errors.name && (
              <p className="text-xs text-clay mt-1">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="text-label text-ink/50 block mb-2">EMAIL</label>
            <input
              id="email"
              type="email"
              {...register("email")}
              className={inputClass(!!errors.email)}
              placeholder="your@email.com"
              autoComplete="email"
            />
            {errors.email && (
              <p className="text-xs text-clay mt-1">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="message" className="text-label text-ink/50 block mb-2">MESSAGE</label>
            <textarea
              id="message"
              {...register("message")}
              rows={5}
              className={inputClass(!!errors.message)}
              placeholder="How can we help?"
            />
            {errors.message && (
              <p className="text-xs text-clay mt-1">{errors.message.message}</p>
            )}
          </div>

          {serverError && (
            <p className="text-sm text-clay">{serverError}</p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-lime text-ink text-label font-bold py-4 rounded hover:opacity-90 disabled:opacity-50 transition-opacity"
          >
            {isSubmitting ? "SENDING..." : "SEND MESSAGE"}
          </button>
        </motion.form>
      )}
    </AnimatePresence>
  )
}
