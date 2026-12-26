"use client"

import { IconCheck, IconKey, IconLoader, IconLockFilled } from "@tabler/icons-react"
import { motion } from "framer-motion"
import { SubmitEvent, useState } from "react"
import { toast } from "sonner"
import { LinkServices } from "@/services/link.service"
import { AnalyticsService } from "@/services/analytics.service"

export function AccessLinkForm({ short, linkID }: { short: string, linkID?: string }) {

  const [submitting, setSubmitting] = useState(false)
  const [password, setPassword] = useState("")

  if (!linkID) return null

  const handleRedirect = async (e: SubmitEvent) => {

    e.preventDefault()
    setSubmitting(true)

    try {

      const { data } = await new LinkServices().protected.validatePassword({ short, password })

      if (!data) {
        throw new Error("Invalid password")
      }

      await new AnalyticsService().recordMetric({
        linkId: linkID,
      })
      window.location.replace(data)

    } catch {

      await new AnalyticsService().recordMetric({
        linkId: linkID,
        status: "wrong_password",
      })

      toast.error("Wrong Password")
      setSubmitting(false)
    }
  }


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
          <div className="rounded-lg border border-green-400/30 bg-green-400/10 p-2.5">
            <IconLockFilled className="size-5 text-green-400" />
          </div>

          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-green-300">Protected access</p>
            <h1 className="truncate text-lg font-semibold text-white">Unlock this SmLink</h1>
          </div>
        </header>

        <form onSubmit={handleRedirect} className="flex flex-col gap-5 p-5 sm:p-6">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wide text-neutral-400">LINK PASSWORD</h2>
            <p className="mt-1 text-sm text-moss-copy">Enter the password provided by the link owner.</p>
          </div>

          <div>
            <label htmlFor="access-password" className="mb-2 block text-sm font-medium text-neutral-200">
              Password
            </label>
            <div className="flex items-center rounded-lg border-1.5 border-moss-border bg-moss-850/80 text-sm transition-colors focus-within:border-green-500">
              <IconKey className="ml-3 size-5 shrink-0 text-moss-dim" aria-hidden="true" />
              <input
                id="access-password"
                name="password"
                className="min-w-0 grow bg-transparent p-3 text-neutral-100 outline-none placeholder:text-moss-dim"
                type="password"
                required
                autoFocus
                disabled={submitting}
                autoComplete="current-password"
                placeholder="Enter the link password"
                value={password}
                onChange={(event) => setPassword(event.currentTarget.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-linear-to-r from-green-500 to-blue-700 px-4 py-2.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
            disabled={submitting}
            aria-busy={submitting}
          >
            {submitting ? <IconLoader className="size-4 animate-spin" /> : <IconCheck className="size-4" />}
            <span>{submitting ? "Validating..." : "Continue"}</span>
          </button>
        </form>
      </motion.div>
    </section>
  )
}