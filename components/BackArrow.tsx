"use client"

import { ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"
import React from "react"

interface BackArrowProps {
  to?: string
  className?: string
  title?: string
}

export default function BackArrow({ to = "/", className = "", title = "Back to Home" }: BackArrowProps) {
  const router = useRouter()

  return (
    <button
      type="button"
      onClick={() => router.push(to)}
      aria-label={title}
      title={title}
      className={
        `fixed top-4 left-4 z-50 inline-flex items-center justify-center rounded-full ` +
        `p-2 bg-white/90 backdrop-blur border border-black/10 shadow hover:bg-gray-100 transition-colors ` +
        `text-gray-800 ${className}`
      }
    >
      <ArrowLeft className="h-5 w-5" />
    </button>
  )
}
