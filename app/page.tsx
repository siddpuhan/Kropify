"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Menu, X, ChevronLeft, ChevronRight, Play, Pause, LogOut, User } from "lucide-react"
import Image from "next/image"
import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth/AuthContext"
import { signOutUser } from "@/lib/auth/authService"

export default function HomePage() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const { user, userProfile, loading } = useAuth()

  const handleSignOut = async () => {
    try {
      await signOutUser()
    } catch (error) {
      console.error("Error signing out:", error)
    }
  }

  const galleryImages = [
    {
      src: "/small-green-plant-sprouting-from-dark-soil.jpg",
      alt: "Small plant sprouting from soil",
    },
    {
      src: "/young-corn-seedlings-in-rich-dark-soil.jpg",
      alt: "Young corn seedlings",
    },
    {
      src: "/wheat-sprouts-emerging-from-fertile-ground.jpg",
      alt: "Wheat sprouts emerging",
    },
  ]

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % galleryImages.length)
    }, 3000) // Increased to 3 seconds for better viewing

    return () => clearInterval(interval)
  }, [galleryImages.length, isAutoPlaying])

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % galleryImages.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === 0 ? galleryImages.length - 1 : prevIndex - 1
    )
  }

  const goToImage = (index: number) => {
    setCurrentImageIndex(index)
  }

  const toggleAutoPlay = () => {
    setIsAutoPlaying(!isAutoPlaying)
  }

  // Removed body scroll lock effect since login modal is removed

  return (
    <>
    {/* Main Content */}
  <div className={`min-h-screen transition-all duration-300`} style={{ backgroundColor: "#d2ddc7" }}>
        {/* Header */}
        <header className="flex items-center justify-between px-4 lg:px-6 py-4 relative">
        {/* Logo */}
        <div className="flex items-center gap-2">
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
          className="hidden lg:block rounded-full px-8 py-3 border-[0.5px] border-solid border-[rgba(0,0,0,1)] leading-5"
          style={{ backgroundColor: "#0c5649",borderRadius:"50px" }}
        >
          <ul className="flex items-center gap-8 text-white font-extralight">
            <li>
              <a href="#" className="hover:text-emerald-200 transition-colors text-[rgba(255,255,255,1)] leading-3">
                Home
              </a>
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
            <li>
              <Link href="/dashboard" className="hover:text-emerald-200 transition-colors">
                Dashboard
              </Link>
            </li>
          </ul>
        </nav>

        {/* Desktop Auth Section & Mobile Menu Button */}
        <div className="flex items-center gap-4">
          {/* Desktop Auth Section */}
          <div className="hidden lg:flex items-center gap-4">
            {loading ? (
              <div className="w-8 h-8 rounded-full bg-emerald-200 animate-pulse"></div>
            ) : user ? (
              <>
                {/* User Profile Section */}
                <div className="flex items-center gap-3 px-4 py-2 bg-emerald-100 rounded-full">
                  <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center">
                    <User className="w-4 h-4 text-white" />
                  </div>
                  <div className="text-sm">
                    <p className="font-semibold text-emerald-800">
                      {userProfile?.name || user.displayName || "User"}
                    </p>
                    <p className="text-emerald-600 text-xs">{user.email}</p>
                  </div>
                  <Button
                    onClick={handleSignOut}
                    variant="ghost"
                    size="sm"
                    className="text-emerald-700 hover:text-emerald-900 hover:bg-emerald-200"
                  >
                    <LogOut className="w-4 h-4" />
                  </Button>
                </div>
              </>
            ) : (
              <>
                <Link href="/login">
                  <Button
                    className="text-black font-semibold border-solid border border-[rgba(0,0,0,1)] transition-colors"
                    style={{ backgroundColor: "#b5E769", borderRadius: "50px", width: "120px", height: "48px" }}
                    onMouseEnter={e => e.currentTarget.style.backgroundColor = '#f5f5dc'}
                    onMouseLeave={e => e.currentTarget.style.backgroundColor = '#b5E769'}
                  >
                    Login
                  </Button>
                </Link>
                <Link href="/signup">
                  <Button
                    className="text-black font-semibold border-solid border border-[rgba(0,0,0,1)] transition-colors"
                    style={{ backgroundColor: "#b5E769", borderRadius: "50px", width: "120px", height: "48px" }}
                    onMouseEnter={e => e.currentTarget.style.backgroundColor = '#f5f5dc'}
                    onMouseLeave={e => e.currentTarget.style.backgroundColor = '#b5E769'}
                  >
                    Sign Up
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 rounded-md"
            style={{ backgroundColor: "#0c5649" }}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-white" />
            ) : (
              <Menu className="w-6 h-6 text-white" />
            )}
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isMobileMenuOpen && (
          <div
            className="absolute top-full left-0 right-0 z-50 lg:hidden mt-2 mx-4 rounded-2xl border border-[rgba(0,0,0,0.1)] shadow-lg"
            style={{ backgroundColor: "#0c5649" }}
          >
            <nav className="p-6">
              <ul className="space-y-4 text-white font-extralight">
                <li>
                  <a 
                    href="#" 
                    className="block py-2 hover:text-emerald-200 transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Home
                  </a>
                </li>
                <li>
                  <Link 
                    href="/about" 
                    className="block py-2 hover:text-emerald-200 transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link 
                    href="/contact" 
                    className="block py-2 hover:text-emerald-200 transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link 
                    href="/dashboard" 
                    className="block py-2 hover:text-emerald-200 transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Dashboard
                  </Link>
                </li>
                {/* Login button removed from mobile menu */}
              </ul>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="px-4 lg:px-6 py-8 lg:py-12">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-end">
            {/* Left Content */}
            <div className="space-y-6 lg:space-y-8 order-2 lg:order-1">
              <div className="space-y-4">
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-black">
                  A better <span style={{ color: "#0c5649" }}>harvest</span>
                  <br />
                  begins with better
                  <br />
                  choices.
                </h1>
                <p className="text-lg sm:text-xl text-gray-700 italic font-light">
                  Turning field insights into stronger yields.
                </p>
              </div>

              {/* Bottom section with plant image and buttons */}
              <div className="flex flex-col gap-4 lg:gap-6 items-start">
                {/* Enhanced Plant Image Gallery */}
                <div className="w-full max-w-sm h-48 sm:h-56 lg:h-64">
                  <div className="w-full h-full rounded-2xl overflow-hidden relative group shadow-lg">
                    {/* Main Image */}
                    <div className="relative w-full h-full">
                      {galleryImages.map((image, index) => (
                        <Image
                          key={index}
                          src={image.src || "/placeholder.svg"}
                          alt={image.alt}
                          fill
                          className={`object-cover transition-all duration-700 ease-in-out ${
                            index === currentImageIndex 
                              ? 'opacity-100 scale-100' 
                              : 'opacity-0 scale-105'
                          }`}
                        />
                      ))}
                    </div>

                    {/* Navigation Controls - Show on hover */}
                    <div className="absolute inset-0 flex items-center justify-between p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button
                        onClick={prevImage}
                        className="flex items-center justify-center w-8 h-8 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
                        aria-label="Previous image"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        onClick={nextImage}
                        className="flex items-center justify-center w-8 h-8 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
                        aria-label="Next image"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Play/Pause Button */}
                    <button
                      onClick={toggleAutoPlay}
                      className="absolute top-3 right-3 flex items-center justify-center w-8 h-8 rounded-full bg-black/50 text-white hover:bg-black/70 transition-all opacity-0 group-hover:opacity-100"
                      aria-label={isAutoPlaying ? "Pause slideshow" : "Play slideshow"}
                    >
                      {isAutoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    </button>

                    {/* Image Title Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                      <p className="text-white text-sm font-medium">
                        {galleryImages[currentImageIndex].alt}
                      </p>
                    </div>
                  </div>

                  {/* Image Indicators */}
                  <div className="flex justify-center gap-2 mt-3">
                    {galleryImages.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => goToImage(index)}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${
                          index === currentImageIndex
                            ? 'w-6 bg-opacity-100'
                            : 'bg-opacity-50 hover:bg-opacity-75'
                        }`}
                        style={{ backgroundColor: '#0c5649' }}
                        aria-label={`Go to image ${index + 1}`}
                      />
                    ))}
                  </div>

                  {/* Image Counter */}
                  {/* Image Counter removed as requested */}
                </div>

                {/* Get Started Button - Below plant image */}
                <div className="relative w-full" style={{ height: '56px' }}>
                  <Link href="/dashboard">
                    <Button
                      className="absolute left-20 text-black font-semibold flex items-center gap-2 border-1 border-black px-8 py-3 w-[170px] h-[50px] bg-[#b5E769] shadow hover:bg-[#f5f5dc] transition-all duration-200"
                      style={{ bottom: '-20px', borderRadius: '50px' }}
                    >
                      Get Started
                      <ArrowRight className="w-5 h-5" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Content - Large Farmer Image */}
            <div className="flex justify-center lg:justify-end order-1 lg:order-2 items-end">
              <div 
                className="relative flex-shrink-0"
                style={{
                  width: "809px",
                  height: "540px",
                  aspectRatio: "403/269"
                }}
              >
                <div className="w-full h-full overflow-hidden relative rounded-3xl">
                  {/* Farmer image */}
                  <Image
                    src="/images/farmer-with-fields.png"
                    alt="Farmer with mobile device"
                    fill
                    className="object-contain object-center"
                  />
                  {/* Dark green box at the bottom */}
                  <div
                    className="absolute bottom-0 left-0 right-0"
                    style={{
                      backgroundColor: "#0c5649",
                      borderBottomLeftRadius: "24px",
                      borderBottomRightRadius: "24px",
                      width: "809px",
                      height: "85px",
                      flexShrink: 0
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Features Section */}
      <section className="px-4 lg:px-6 py-12 lg:py-16 relative">
        <div className="absolute inset-0">
          <div className="h-1/2" style={{ backgroundColor: "#d2ddc7" }} />
          <div className="h-1/2" style={{ backgroundColor: "#f5f5dc" }} />
        </div>

        <div className="container-site relative z-10">
          <div className="rounded-3xl p-6 lg:p-12" style={{ backgroundColor: "#0c5649" }}>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl mb-8 lg:mb-16 text-left text-[rgba(245,245,220,1)] font-normal">
              Empowering Growth
              <br />
              Through Vision & Values
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
              {/* Crop-Yield Prediction */}
              <div className="text-center space-y-4 lg:space-y-6">
                <div className="flex justify-center">
                  <svg width="50" height="50" className="lg:w-[60px] lg:h-[60px]" viewBox="0 0 24 24" fill="none">
                    <rect x="3" y="3" width="4" height="18" fill="white" />
                    <rect x="10" y="8" width="4" height="13" fill="white" />
                    <rect x="17" y="5" width="4" height="16" fill="white" />
                  </svg>
                </div>
                <h3 className="text-xl lg:text-2xl font-bold text-white">Crop-Yield Prediction</h3>
                <p className="text-gray-300 text-base lg:text-lg">Understand your soil's nutrients and condition.</p>
              </div>

              {/* Weather Insights */}
              <div className="text-center space-y-4 lg:space-y-6">
                <div className="flex justify-center">
                  <svg width="50" height="50" className="lg:w-[60px] lg:h-[60px]" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"
                      stroke="white"
                      strokeWidth="2"
                      fill="none"
                    />
                    <path d="m13 16 2 2 2-2" stroke="white" strokeWidth="2" fill="none" />
                    <path d="M17 18v-6" stroke="white" strokeWidth="2" fill="none" />
                  </svg>
                </div>
                <h3 className="text-xl lg:text-2xl font-bold text-white">Weather Insights</h3>
                <p className="text-gray-300 text-base lg:text-lg">Rainfall, temperature, and drought risk predictions.</p>
              </div>

              {/* Soil Health Monitoring */}
              <div className="text-center space-y-4 lg:space-y-6 md:col-span-2 lg:col-span-1">
                <div className="flex justify-center">
                  <svg width="50" height="50" className="lg:w-[60px] lg:h-[60px]" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M7 13c0 6 4 9 5 9s5-3 5-9c0-2-1-4-5-4s-5 2-5 4"
                      stroke="white"
                      strokeWidth="2"
                      fill="none"
                    />
                    <path d="m13 16 2 2 2-2" stroke="white" strokeWidth="2" fill="none" />
                    <path
                      d="M3 13h2m16 0h2M12 3V1M6.31 7.31l-1.42-1.42M17.69 7.31l1.42-1.42"
                      stroke="white"
                      strokeWidth="2"
                      fill="none"
                    />
                  </svg>
                </div>
                <h3 className="text-xl lg:text-2xl font-bold text-white">Soil Health Monitoring</h3>
                <p className="text-gray-300 text-base lg:text-lg">Accurate yield forecasts based on soil, weather, and past data</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Insights Section */}
      <section className="px-4 lg:px-6 py-12 lg:py-16" style={{ backgroundColor: "#f5f5dc" }}>
        <div className="container-site">
          <div className="text-center space-y-4 lg:space-y-6 mb-8 lg:mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl text-black font-normal">Insights at Your Fingertips</h2>
            <p className="text-lg sm:text-xl max-w-3xl mx-auto text-[rgba(12,86,73,1)] px-4">
              Track soil nutrients, monitor weather, and predict yields with AI-powered insights. Our dashboard turns
              complex data into simple, actionable guidance.
            </p>
          </div>

          {/* Mockup Placeholder */}
          <div className="flex justify-center">
            <div
              className="bg-white shadow-lg w-full max-w-4xl aspect-[16/10] rounded-[20px] lg:rounded-[30px]"
            >
              {/* This is a placeholder for future mockup content */}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-4 lg:px-6 py-12 lg:py-16" style={{ backgroundColor: "#d2ddc7" }}>
        <div className="container-site">
          <div className="space-y-6 lg:space-y-8">
            <div className="space-y-4 max-w-4xl">
              <h2 className="font-bold text-left text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight" style={{ color: "#0c5649" }}>
                Got Questions?
                <br />
                We've got you
                <br />
                covered!
              </h2>
              <p className="text-base lg:text-lg text-black">
                If your question isn't answered here, shoot us an email at{" "}
                <span className="font-semibold">support@kropify.com</span>
              </p>
            </div>

            <div className="space-y-4 flex flex-col items-center mt-6 lg:mt-8">
              <div className="bg-white shadow-sm rounded-[15px] lg:rounded-[20px] w-full max-w-5xl h-32 sm:h-40 lg:h-48">
                {/* FAQ item placeholder */}
              </div>
              <div className="bg-white shadow-sm rounded-[15px] lg:rounded-[20px] w-full max-w-5xl h-32 sm:h-40 lg:h-48">
                {/* FAQ item placeholder */}
              </div>
              <div className="bg-white shadow-sm rounded-[15px] lg:rounded-[20px] w-full max-w-5xl h-32 sm:h-40 lg:h-48">
                {/* FAQ item placeholder */}
              </div>
            </div>

            {/* View More FAQs Button */}
            <div className="flex justify-center pt-6 lg:pt-8">
              <Button
                className="text-white font-semibold rounded-full text-base lg:text-lg px-6 lg:px-8 py-3 lg:py-4 hover:opacity-90 h-12 lg:h-16"
                style={{ backgroundColor: "#0c5649" }}
              >
                View More FAQs
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="bg-black text-white px-4 lg:px-6 py-12 lg:py-16">
        <div className="container-site">
          {/* Top Section - Logo and Social Icons */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-6 mb-8 lg:mb-12">
            <div className="flex items-center gap-2">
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
                  <path
                    d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z"
                    fill="currentColor"
                  />
                  <path d="M12 16C12 16 8 18 8 22H16C16 18 12 16 12 16Z" fill="currentColor" />
                </svg>
              </div>
              <span className="text-xl lg:text-2xl font-bold text-white">KROPIFY</span>
            </div>

            {/* Social Media Icons */}
            <div className="flex gap-3 lg:gap-4">
              <div
                className="w-10 h-10 lg:w-12 lg:h-12 rounded-full flex items-center justify-center hover:opacity-80 cursor-pointer"
                style={{ backgroundColor: "#0c5649" }}
              >
                <svg width="18" height="18" className="lg:w-5 lg:h-5" viewBox="0 0 24 24" fill="white">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </div>
              <div
                className="w-10 h-10 lg:w-12 lg:h-12 rounded-full flex items-center justify-center hover:opacity-80 cursor-pointer"
                style={{ backgroundColor: "#0c5649" }}
              >
                <svg width="18" height="18" className="lg:w-5 lg:h-5" viewBox="0 0 24 24" fill="white">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </div>
              <div
                className="w-10 h-10 lg:w-12 lg:h-12 rounded-full flex items-center justify-center hover:opacity-80 cursor-pointer"
                style={{ backgroundColor: "#0c5649" }}
              >
                <svg width="18" height="18" className="lg:w-5 lg:h-5" viewBox="0 0 24 24" fill="white">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                </svg>
              </div>
              <div
                className="w-10 h-10 lg:w-12 lg:h-12 rounded-full flex items-center justify-center hover:opacity-80 cursor-pointer"
                style={{ backgroundColor: "#0c5649" }}
              >
                <svg width="18" height="18" className="lg:w-5 lg:h-5" viewBox="0 0 24 24" fill="white">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Navigation Grid - Responsive Layout */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 lg:gap-8 mb-8 lg:mb-12">
            {/* Solutions */}
            <div className="space-y-3 lg:space-y-4">
              <h3 className="text-base lg:text-lg font-semibold text-white">Solutions</h3>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Crop Monitoring
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Yield Prediction
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Weather Analytics
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Soil Health
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Farm Management
                  </a>
                </li>
              </ul>
            </div>

            {/* Platform */}
            <div className="space-y-3 lg:space-y-4">
              <h3 className="text-base lg:text-lg font-semibold text-white">Platform</h3>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Web Dashboard
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Mobile App
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    API Access
                  </a>
                </li>
              </ul>
            </div>

            {/* Resources */}
            <div className="space-y-3 lg:space-y-4">
              <h3 className="text-base lg:text-lg font-semibold text-white">Resources</h3>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Tutorials
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Case Studies
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Webinars
                  </a>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div className="space-y-3 lg:space-y-4">
              <h3 className="text-base lg:text-lg font-semibold text-white">Company</h3>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Our Mission
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Careers
                  </a>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div className="space-y-3 lg:space-y-4">
              <h3 className="text-base lg:text-lg font-semibold text-white">Legal</h3>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Data Security
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Cookie Policy
                  </a>
                </li>
              </ul>
            </div>

            {/* Support */}
            <div className="space-y-3 lg:space-y-4">
              <h3 className="text-base lg:text-lg font-semibold text-white">Support</h3>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Live Chat
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Legal Text */}
          <div className="border-t border-gray-800 pt-6 lg:pt-8">
            <div className="space-y-4 text-xs text-gray-400">
              <p>
                The website is operated by KROPIFY, a company bearing registration number AG123456 and having its
                registered address at 123 Agriculture Drive, Farm Valley, CA 95123. KROPIFY is regulated by the
                Agricultural Technology Authority (ATA), license number AT789012 and having its registered address at
                Suite 100, Tech Plaza, Innovation District, CA 94105.
              </p>
              <p>
                <strong>Risk Warning:</strong> Agricultural investments and technology solutions involve varying levels
                of risk. Crop yields and farm performance may be affected by weather conditions, market fluctuations,
                and other factors beyond our control. Past performance of agricultural technologies does not guarantee
                future results. Please ensure that you fully understand the risks involved before making any farming
                decisions. Our risk disclosure can be found in our terms and conditions.
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* (Removed older duplicate modal that caused black overlay) */}
      </div>

      {/* Login/Signup Modal removed */}
    </>
  )
}
