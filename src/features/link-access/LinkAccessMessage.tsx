"use client"

import { IconAlertTriangle, IconArrowLeft, IconLinkOff } from "@tabler/icons-react"
import { motion } from "framer-motion"
import Link from "next/link"

interface Props {
  type: "error" | "not-found"
}

const content = {
  error: {
    eyebrow: "Something went wrong",
    title: "We could not open this link",
    description: "An unexpected error occurred while processing the link. Please try again later.",
    action: "Return home",
    icon: IconAlertTriangle,
    accent: "amber",
    status: "The destination could not be opened",
  },
  "not-found": {
    eyebrow: "Link unavailable",
    title: "This link does not exist",
    description: "The short link may be incorrect, deleted, or no longer available.",
    action: "Go back home",
    icon: IconLinkOff,
    accent: "sky",
    status: "Check the URL and try again",
  },
} as const

export function LinkAccessMessage({ type }: Props) {
  const message = content[type]
  const Icon = message.icon
  const isError = message.accent === "amber"

  return (
    <section className="flex min-h-screen w-full items-center justify-center bg-moss-950 px-4 py-10">
      <motion.div
        className="w-full max-w-lg overflow-hidden rounded-lg border border-moss-border bg-card shadow-card"
        initial={{ scale: 0.96, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.96, opacity: 0 }}
        transition={{ duration: 0.15 }}
      >
        <header className="flex items-center gap-4 border-b border-moss-rule px-5 py-5 sm:px-6">
          <div className={`rounded-lg border p-2.5 ${isError ? "border-amber-400/30 bg-amber-400/10" : "border-sky-400/30 bg-sky-400/10"}`}>
            <Icon className={`size-5 ${isError ? "text-amber-400" : "text-sky-400"}`} stroke={1.7} />
          </div>

          <div className="min-w-0">
            <p className={`text-[11px] font-semibold uppercase tracking-wide ${isError ? "text-amber-300" : "text-sky-300"}`}>
              {message.eyebrow}
            </p>
            <h1 className="truncate text-lg font-semibold text-white">{message.title}</h1>
          </div>
        </header>

        <section className="flex flex-col gap-5 p-5 sm:p-6">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wide text-neutral-400">LINK STATUS</h2>
            <p className="mt-1 text-sm leading-6 text-moss-copy">{message.description}</p>
          </div>

          <div className={`flex items-center gap-3 border-y border-moss-rule py-3 text-sm ${isError ? "text-amber-200" : "text-sky-200"}`}>
            <IconLinkOff className={`size-5 shrink-0 ${isError ? "text-amber-400" : "text-sky-400"}`} />
            <span>{message.status}</span>
          </div>

          <Link
            href="/"
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-moss-border bg-moss-850/80 px-4 py-2.5 text-sm font-semibold text-neutral-100 transition-colors hover:border-neutral-600 hover:bg-moss-800"
          >
            <IconArrowLeft className="size-4" />
            {message.action}
          </Link>
        </section>
      </motion.div>
    </section>
  )
}