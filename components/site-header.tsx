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
    <header className="relative px-4 lg:px-6 py-6 flex items-center transition-colors duration-300" style={{ backgroundColor: getNavbarBackground() }}>
      {/* Logo */}
      <div className="flex items-center gap-3 shrink-0 group cursor-pointer">
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl"
          style={{ 
            backgroundColor: "#0c5649",
            background: "linear-gradient(135deg, #0c5649 0%, #0a4a3d 100%)"
          }}
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-white transition-transform duration-300 group-hover:rotate-12"
          >
            <path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" fill="currentColor" />
            <path d="M12 16C12 16 8 18 8 22H16C16 18 12 16 12 16Z" fill="currentColor" />
          </svg>
        </div>
        <span className="text-2xl lg:text-2xl font-bold tracking-tight transition-all duration-300 group-hover:scale-105" style={{ color: "#0c5649" }}>
          KROPIFY
        </span>
      </div>

      {/* Desktop Navigation */}
      <nav
        className="hidden lg:block absolute left-1/2 -translate-x-1/2 rounded-full px-12 py-4 border-2 border-black/20 shadow-xl backdrop-blur-sm transition-all duration-300 hover:shadow-2xl hover:scale-105"
        style={{ 
          backgroundColor: "#0c5649",
          background: "linear-gradient(135deg, #0c5649 0%, #0a4a3d 100%)",
          borderRadius: "50px" 
        }}
      >
        <ul className="flex items-center gap-12 text-white font-medium">
          <li>
            <Link 
              href="/" 
              className={`relative transition-all duration-200 hover:text-[#b5E769] ${pathname === "/" ? "text-[#b5E769]" : ""}`}
            >
              Home
              {pathname === "/" && (
                <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#b5E769] rounded-full"></span>
              )}
            </Link>
          </li>
          <li>
            <Link 
              href="/about" 
              className={`relative transition-all duration-200 hover:text-[#b5E769] ${pathname === "/about" ? "text-[#b5E769]" : ""}`}
            >
              About
              {pathname === "/about" && (
                <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#b5E769] rounded-full"></span>
              )}
            </Link>
          </li>
          <li>
            <Link 
              href="/contact" 
              className={`relative transition-all duration-200 hover:text-[#b5E769] ${pathname === "/contact" ? "text-[#b5E769]" : ""}`}
            >
              Contact Us
              {pathname === "/contact" && (
                <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#b5E769] rounded-full"></span>
              )}
            </Link>
          </li>
          {!loading && user && (
            <li>
              <Link 
                href="/dashboard" 
                className={`relative transition-all duration-200 hover:text-[#b5E769] ${pathname === "/dashboard" ? "text-[#b5E769]" : ""}`}
              >
                Dashboard
                {pathname === "/dashboard" && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#b5E769] rounded-full"></span>
                )}
              </Link>
            </li>
          )}
        </ul>
      </nav>

      {/* Auth actions */}
      <div className="flex items-center gap-4 ml-auto">
        {!loading && user && <UserProfileButton />}

        {/* Desktop login/signup for guests */}
        <div className="hidden lg:flex items-center gap-3">
          {!loading && !user && (
            <>
              <Link href="/login">
                <Button
                  className="text-black font-semibold border-2 border-black/30 transition-all duration-300 hover:scale-105 hover:shadow-lg"
                  style={{ backgroundColor: "#b5E769", borderRadius: "50px", width: "130px", height: "52px" }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#f5f5dc")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#b5E769")}
                >
                  Login
                </Button>
              </Link>
              <Link href="/signup">
                <Button
                  className="text-black font-semibold border-2 border-black/30 transition-all duration-300 hover:scale-105 hover:shadow-lg"
                  style={{ backgroundColor: "#b5E769", borderRadius: "50px", width: "130px", height: "52px" }}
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
          className="lg:hidden p-3 rounded-xl shadow-lg transition-all duration-300 hover:scale-110"
          style={{ 
            backgroundColor: "#0c5649",
            background: "linear-gradient(135deg, #0c5649 0%, #0a4a3d 100%)"
          }}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle mobile menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div
          className="absolute top-full left-0 right-0 z-50 lg:hidden mt-4 mx-4 rounded-3xl border-2 border-black/20 shadow-2xl backdrop-blur-lg animate-in slide-in-from-top duration-300"
          style={{ 
            backgroundColor: "#0c5649",
            background: "linear-gradient(135deg, #0c5649 0%, #0a4a3d 100%)"
          }}
        >
          <nav className="p-6">
            <ul className="space-y-2 text-white font-medium">
              <li>
                <Link 
                  href="/" 
                  className={`block py-3 px-4 rounded-xl transition-all duration-200 hover:bg-white/10 hover:text-[#b5E769] ${pathname === "/" ? "bg-white/10 text-[#b5E769]" : ""}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link 
                  href="/about" 
                  className={`block py-3 px-4 rounded-xl transition-all duration-200 hover:bg-white/10 hover:text-[#b5E769] ${pathname === "/about" ? "bg-white/10 text-[#b5E769]" : ""}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  About
                </Link>
              </li>
              <li>
                <Link 
                  href="/contact" 
                  className={`block py-3 px-4 rounded-xl transition-all duration-200 hover:bg-white/10 hover:text-[#b5E769] ${pathname === "/contact" ? "bg-white/10 text-[#b5E769]" : ""}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Contact Us
                </Link>
              </li>
              {!loading && user && (
                <li>
                  <Link 
                    href="/dashboard" 
                    className={`block py-3 px-4 rounded-xl transition-all duration-200 hover:bg-white/10 hover:text-[#b5E769] ${pathname === "/dashboard" ? "bg-white/10 text-[#b5E769]" : ""}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Dashboard
                  </Link>
                </li>
              )}
              {!loading && user && (
                <li className="pt-4 border-t border-white/20 flex items-center px-4">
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
