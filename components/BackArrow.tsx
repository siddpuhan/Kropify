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
        `fixed top-6 left-6 z-50 inline-flex items-center justify-center rounded-full ` +
        `p-3 bg-white border border-gray-300 shadow-lg hover:bg-gray-100 transition-all duration-300 ` +
        `text-gray-800 hover:shadow-xl transform hover:scale-105 ${className}`
      }
    >
      <ArrowLeft className="h-6 w-6" />
    </button>
  )
}
