"use client"

import { AnimatePresence, motion } from "framer-motion";
import { ReactNode, useEffect, useState } from "react";
import { createPortal } from "react-dom";

interface ModalLayoutProps {
  children: ReactNode
  isOpen: boolean
  label: string
  onClickOutside?: () => void
  submitting?: boolean
}

export default function ModalLayout({ children, isOpen, label, onClickOutside, submitting }: ModalLayoutProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!isOpen || submitting || !onClickOutside) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        onClickOutside()
      }
    }

    window.addEventListener("keydown", handleKeyDown)

    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isOpen, onClickOutside, submitting])

  if (!mounted) return null

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.section
          className={`fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm ${submitting ? "pointer-events-none" : ""}`}
          role="dialog"
          aria-modal="true"
          aria-label={label}
          aria-busy={submitting}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClickOutside}
        >
          {children}
        </motion.section>
      )}
    </AnimatePresence>,
    document.body,
  );
}
