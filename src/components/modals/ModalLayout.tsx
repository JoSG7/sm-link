"use client"

import { ReactNode, useEffect, useState } from "react";
import { createPortal } from "react-dom";

interface ModalLayoutProps {
  children: ReactNode
  isOpen: boolean
  label: string
  onClose: () => void
}

export default function ModalLayout({ children, isOpen, label }: ModalLayoutProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted || !isOpen) return null

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={label}
    >
      {children}
    </div>,
    document.body,
  );
}
