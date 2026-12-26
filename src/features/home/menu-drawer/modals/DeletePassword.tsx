"use client"

import { IconCheck, IconLoader, IconTrash } from "@tabler/icons-react"
import { motion } from "framer-motion"
import { SubmitEvent, useState } from "react"
import { toast } from "sonner"
import ModalLayout from "@/components/modals/ModalLayout"
import { useDispatch } from "react-redux"
import { recordChange } from "@/store/link-changes-slice"
import { LinkServices } from "@/services/link.service"

interface DeletePasswordModalProps {
  isOpen: boolean
  short: string
  onClose: () => void
}

export function DeletePasswordModal({ isOpen, short, onClose }: DeletePasswordModalProps) {
  const [submitting, setSubmitting] = useState(false)

  const dispatch = useDispatch()

  const handleDelete = async (e: SubmitEvent) => {

    e.preventDefault()
    setSubmitting(true)

    try {

      const { data } = await new LinkServices().protected.deletePassword(short)
      dispatch(recordChange())
      toast.success(data)
      onClose()

    } catch (e) {

      toast.error((e as Error).message)

    } finally {

      setSubmitting(false)

    }
  }


  return (
    <ModalLayout
      isOpen={isOpen}
      label="Remove link password"
      submitting={submitting}
      onClickOutside={onClose}
    >
      <motion.form
        className="flex w-[90vw] max-h-[90vh] min-h-0 max-w-145 flex-col overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950 sm:w-[80vw] lg:w-[70vw]"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ duration: 0.1 }}
        onClick={(event) => event.stopPropagation()}
        onSubmit={handleDelete}
      >
        <header className="flex shrink-0 items-center justify-between gap-4 border-b border-neutral-800 p-4 px-5 sm:px-6 sm:py-5">
          <div className="flex min-w-0 items-center gap-4">
            <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-2.5">
              <IconTrash className="size-5 text-red-400" />
            </div>

            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-red-300">Danger Zone</p>
              <h1 className="truncate text-lg font-semibold text-white">Remove password</h1>
            </div>
          </div>

          <button
            type="submit"
            className="flex shrink-0 items-center gap-2 rounded-lg bg-linear-to-b from-red-500 to-red-600/50 px-3 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
            disabled={submitting}
          >
            {submitting ? <IconLoader className="size-4 animate-spin" /> : <IconCheck className="size-4" />}
            <span className="hidden sm:inline">{submitting ? "Removing..." : "Remove"}</span>
          </button>
        </header>

        <section className="min-h-0 flex-1 overflow-y-auto p-6">
          <div className="flex flex-col gap-4">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wide text-neutral-400">PASSWORD DETAILS</h2>
              <p className="text-sm text-neutral-500">This SmLink will become accessible without a password.</p>
            </div>

            <p className="rounded-lg border-1.5 border-red-500/30 bg-red-500/10 p-2.5 text-sm text-red-300">
              Are you sure you want to remove the password from <span className="font-semibold">{short}</span>?
            </p>
          </div>
        </section>
      </motion.form>
    </ModalLayout>
  )
}