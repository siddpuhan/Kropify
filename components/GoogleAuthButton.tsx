"use client"

import * as React from "react"
import { Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"

// Simple official Google G composed of multi-color paths
const GoogleG = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#EA4335" d="M12 10.8v3.6h5.1c-.2 1.2-.9 2.2-2 2.9l3.3 2.6c1.9-1.8 3-4.4 3-7.5 0-.7-.1-1.4-.2-2H12z" />
    <path fill="#34A853" d="M6.6 14.3l-.8.6-2.6 2c1.5 3 4.6 5.1 8.3 5.1 2.5 0 4.6-.8 6.1-2.2l-3.3-2.6c-.9.6-2 1-2.8 1-2.4 0-4.5-1.6-5.2-3.9z" />
    <path fill="#4A90E2" d="M20.4 6.3l-3.3 2.6c.8.5 1.5 1.4 1.9 2.3.4 1 .5 2 .5 3.1 0 .7-.1 1.4-.2 2H12v-3.6h5.1c-.2-1.2-.9-2.3-2-3L20.4 6.3z" />
    <path fill="#FBBC05" d="M6.6 9.7c.7-2.3 2.8-3.9 5.2-3.9 1.2 0 2.4.4 3.3 1.1l2.5-2.5C16.5 2.9 14.4 2 11.8 2 8 2 4.9 4.1 4 7.1l2.6 2.6z" />
    <path fill="none" d="M2 2h20v20H2z" />
  </svg>
)

interface GoogleAuthButtonProps {
  onClick: () => void | Promise<void>
  loading?: boolean
  className?: string
  label?: string
  size?: "sm" | "md" | "lg"
  disabled?: boolean
}

const sizeMap = {
  sm: { height: "h-10", icon: "w-4 h-4", text: "text-sm" },
  md: { height: "h-12", icon: "w-5 h-5", text: "text-sm" },
  lg: { height: "h-14", icon: "w-6 h-6", text: "text-base" },
}

export function GoogleAuthButton({
  onClick,
  loading = false,
  className = "",
  label = "Continue with Google",
  size = "md",
  disabled = false,
}: GoogleAuthButtonProps) {
  const s = sizeMap[size]
  return (
    <Button
      type="button"
      onClick={onClick}
      disabled={loading || disabled}
      variant="outline"
      className={`group w-full ${s.height} rounded-xl bg-white border border-gray-300 hover:bg-gray-50 active:bg-gray-100 text-gray-800 font-medium transition-colors shadow-sm hover:shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-emerald-400 disabled:opacity-60 disabled:cursor-not-allowed ${className}`}
    >
      {loading ? (
        <Loader2 className={`${s.icon} animate-spin`} />
      ) : (
        <div className="flex items-center justify-center space-x-3">
          <GoogleG className={s.icon} />
          <span className={`${s.text} tracking-wide`}>{label}</span>
        </div>
      )}
    </Button>
  )
}
