"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth/AuthContext"

interface HeroCTAProps {
  className?: string
}

export function HeroCTA({ className }: HeroCTAProps) {
  const { user, loading } = useAuth()

  if (loading || user) return null

  return (
    <div className={`flex items-center gap-4 ${className ?? ""}`}>
      <Link href="/login">
        <Button
          className="text-black font-semibold border border-[rgba(0,0,0,1)] transition-colors"
          style={{ backgroundColor: "#b5E769", borderRadius: "50px", width: "120px", height: "48px" }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#f5f5dc")}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#b5E769")}
        >
          Login
        </Button>
      </Link>
      <Link href="/signup">
        <Button
          className="text-black font-semibold border border-[rgba(0,0,0,1)] transition-colors"
          style={{ backgroundColor: "#b5E769", borderRadius: "50px", width: "120px", height: "48px" }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#f5f5dc")}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#b5E769")}
        >
          Sign Up
        </Button>
      </Link>
    </div>
  )
}
