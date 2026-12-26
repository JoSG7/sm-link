"use client"

import { IconArrowLeft, IconClockOff, IconLinkOff } from "@tabler/icons-react"
import { motion } from "framer-motion"
import Link from "next/link"

export function LinkIsExpired() {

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
          <div className="rounded-lg border border-amber-400/30 bg-amber-400/10 p-2.5">
            <IconClockOff className="size-5 text-amber-400" />
          </div>

          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-amber-300">Access unavailable</p>
            <h1 className="truncate text-lg font-semibold text-white">This link has expired</h1>
          </div>
        </header>

        <section className="flex flex-col gap-5 p-5 sm:p-6">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wide text-neutral-400">LINK STATUS</h2>
            <p className="mt-1 text-sm leading-6 text-moss-copy">
              This link reached its expiration date and is no longer available.
            </p>
          </div>

          <div className="flex items-center gap-3 border-y border-moss-rule py-3 text-sm text-amber-200">
            <IconLinkOff className="size-5 shrink-0 text-amber-400" />
            <span>The destination cannot be opened</span>
          </div>

          <Link
            href="/"
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-moss-border bg-moss-850/80 px-4 py-2.5 text-sm font-semibold text-neutral-100 transition-colors hover:border-neutral-600 hover:bg-moss-800"
          >
            <IconArrowLeft className="size-4" />
            Return home
          </Link>
        </section>
      </motion.div>
    </section>
  )

}