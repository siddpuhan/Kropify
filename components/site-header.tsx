"use client"

import Link from "next/link"
import { useEffect, useMemo, useState } from "react"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { useAuth } from "@/lib/auth/AuthContext"
import { UserProfileButton } from "@/components/UserProfileButton"

export function SiteHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const { user, loading } = useAuth()
  const pathname = usePathname()

  useEffect(() => {
    setMounted(true)
  }, [])

  // Avoid SSR/CSR mismatch by rendering nothing until after mount
  if (!mounted) return null

  // Hide header on auth routes to avoid duplication; show on landing and static pages
  const hideHeader =
    pathname === "/login" ||
    pathname === "/signup"
  if (hideHeader) return null

  // Dynamic background color based on current page
  const getNavbarBackground = () => {
    if (pathname === "/") {
      return "#d2ddc7" // Home page background
    }
    return "#f5f5dc" // About, Contact, Dashboard, and other pages background
  }

  return (
    <header className="relative px-4 lg:px-6 py-4 flex items-center transition-colors duration-300" style={{ backgroundColor: getNavbarBackground() }}>
      {/* Logo */}
      <div className="flex items-center gap-2 shrink-0">
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center"
          style={{ backgroundColor: "#0c5649" }}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-white"
          >
            <path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" fill="currentColor" />
            <path d="M12 16C12 16 8 18 8 22H16C16 18 12 16 12 16Z" fill="currentColor" />
          </svg>
        </div>
        <span className="text-xl lg:text-2xl font-bold" style={{ color: "#0c5649" }}>
          KROPIFY
        </span>
      </div>

      {/* Desktop Navigation */}
      <nav
        className="hidden lg:block absolute left-1/2 -translate-x-1/2 rounded-full px-10 py-3 border border-[rgba(0,0,0,1)] leading-5 shadow-sm"
        style={{ backgroundColor: "#0c5649", borderRadius: "50px" }}
      >
        <ul className="flex items-center gap-10 text-white font-extralight">
          <li>
            <Link href="/" className="hover:text-emerald-200 transition-colors text-[rgba(255,255,255,1)] leading-3">
              Home
            </Link>
          </li>
          <li>
            <Link href="/about" className="hover:text-emerald-200 transition-colors">
              About
            </Link>
          </li>
          <li>
            <Link href="/contact" className="hover:text-emerald-200 transition-colors">
              Contact Us
            </Link>
          </li>
          {!loading && user && (
            <li>
              <Link href="/dashboard" className="hover:text-emerald-200 transition-colors">
                Dashboard
              </Link>
            </li>
          )}
        </ul>
      </nav>

      {/* Auth actions */}
      <div className="flex items-center gap-4 ml-auto">
        {!loading && user && <UserProfileButton />}

        {/* Desktop login/signup for guests */}
        <div className="hidden lg:flex items-center gap-4">
          {!loading && !user && (
            <>
              <Link href="/login">
                <Button
                  className="text-black font-semibold border-solid border border-[rgba(0,0,0,1)] transition-colors"
                  style={{ backgroundColor: "#b5E769", borderRadius: "50px", width: "120px", height: "48px" }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#f5f5dc")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#b5E769")}
                >
                  Login
                </Button>
              </Link>
              <Link href="/signup">
                <Button
                  className="text-black font-semibold border-solid border border-[rgba(0,0,0,1)] transition-colors"
                  style={{ backgroundColor: "#b5E769", borderRadius: "50px", width: "120px", height: "48px" }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#f5f5dc")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#b5E769")}
                >
                  Sign Up
                </Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden p-2 rounded-md"
          style={{ backgroundColor: "#0c5649" }}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle mobile menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div
          className="absolute top-full left-0 right-0 z-50 lg:hidden mt-2 mx-4 rounded-2xl border border-[rgba(0,0,0,0.1)] shadow-lg"
          style={{ backgroundColor: "#0c5649" }}
        >
          <nav className="p-6">
            <ul className="space-y-4 text-white font-extralight">
              <li>
                <Link href="/" className="block py-2 hover:text-emerald-200 transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="block py-2 hover:text-emerald-200 transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="block py-2 hover:text-emerald-200 transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
                  Contact Us
                </Link>
              </li>
              {!loading && user && (
                <li>
                  <Link href="/dashboard" className="block py-2 hover:text-emerald-200 transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
                    Dashboard
                  </Link>
                </li>
              )}
              {!loading && user && (
                <li className="pt-2 flex items-center">
                  <UserProfileButton />
                  <span className="ml-3 text-sm opacity-80">Profile</span>
                </li>
              )}
            </ul>
          </nav>
        </div>
      )}
    </header>
  )
}
