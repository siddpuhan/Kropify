"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Menu, X } from "lucide-react"
import Image from "next/image"
import { useState, useEffect } from "react"

export default function HomePage() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false)
  const [isSignUp, setIsSignUp] = useState(false)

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
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % galleryImages.length)
    }, 2000)

    return () => clearInterval(interval)
  }, [galleryImages.length])

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isLoginModalOpen) {
      const { overflow } = document.body.style
      document.body.dataset.prevOverflow = overflow
      document.body.style.overflow = 'hidden'
    } else {
      if (document.body.dataset.prevOverflow !== undefined) {
        document.body.style.overflow = document.body.dataset.prevOverflow
        delete document.body.dataset.prevOverflow
      } else {
        document.body.style.overflow = ''
      }
    }
    return () => {
      if (document.body.dataset.prevOverflow !== undefined) {
        document.body.style.overflow = document.body.dataset.prevOverflow
        delete document.body.dataset.prevOverflow
      } else {
        document.body.style.overflow = ''
      }
    }
  }, [isLoginModalOpen])

  return (
    <>
      {/* Main Content with conditional blur */}
  <div className={`min-h-screen ${isLoginModalOpen ? 'blur-md' : ''} transition-all duration-300`} style={{ backgroundColor: "#d2ddc7" }}>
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
          style={{ backgroundColor: "#0c5649" }}
        >
          <ul className="flex items-center gap-8 text-white font-extralight">
            <li>
              <a href="#" className="hover:text-emerald-200 transition-colors text-[rgba(255,255,255,1)] leading-3">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-emerald-200 transition-colors">
                About
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-emerald-200 transition-colors">
                Contact Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-emerald-200 transition-colors">
                Dashboard
              </a>
            </li>
          </ul>
        </nav>

        {/* Mobile Menu Button & Desktop Login */}
        <div className="flex items-center gap-4">
          {/* Desktop Login Button */}
          <Button
            className="hidden lg:flex text-black font-semibold rounded-full hover:opacity-90 border-solid border border-[rgba(0,0,0,1)] flex-col py-5 px-[31px]"
            style={{ backgroundColor: "#b5E769" }}
            onClick={() => setIsLoginModalOpen(true)}
          >
            Login
          </Button>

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
                  <a 
                    href="#" 
                    className="block py-2 hover:text-emerald-200 transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    About
                  </a>
                </li>
                <li>
                  <a 
                    href="#" 
                    className="block py-2 hover:text-emerald-200 transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Contact Us
                  </a>
                </li>
                <li>
                  <a 
                    href="#" 
                    className="block py-2 hover:text-emerald-200 transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Dashboard
                  </a>
                </li>
                <li className="pt-4 border-t border-emerald-700">
                  <Button
                    className="w-full text-black font-semibold rounded-full hover:opacity-90 border-solid border border-[rgba(0,0,0,1)] py-3 px-6"
                    style={{ backgroundColor: "#b5E769" }}
                    onClick={() => {
                      setIsMobileMenuOpen(false)
                      setIsLoginModalOpen(true)
                    }}
                  >
                    Login
                  </Button>
                </li>
              </ul>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="px-4 lg:px-6 py-8 lg:py-12">
        <div className="max-w-7xl mx-auto">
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

              {/* Bottom section with plant image and button */}
              <div className="flex flex-col gap-4 lg:gap-6 items-start">
                {/* Plant Image Gallery - Smaller size on left */}
                <div className="w-full max-w-xs h-40 sm:h-48 lg:h-56">
                  <div className="w-full h-full bg-black rounded-2xl overflow-hidden relative">
                    <Image
                      src={galleryImages[currentImageIndex].src || "/placeholder.svg"}
                      alt={galleryImages[currentImageIndex].alt}
                      fill
                      className="object-cover transition-opacity duration-500"
                    />
                  </div>
                </div>

                {/* Get Started Button - Below plant image */}
                <Button
                  className="text-black font-semibold rounded-full text-base lg:text-lg flex items-center gap-2 hover:opacity-90 border-solid border-2 border border-[rgba(0,0,0,1)] py-4 lg:py-6 px-6 lg:px-8 w-auto h-12 lg:h-16"
                  style={{ backgroundColor: "#b5E769" }}
                >
                  Get Started
                  <ArrowRight className="w-4 h-4 lg:w-5 lg:h-5" />
                </Button>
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

        <div className="max-w-7xl mx-auto relative z-10">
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
        <div className="max-w-7xl mx-auto">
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
        <div className="max-w-7xl mx-auto">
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
        <div className="max-w-7xl mx-auto">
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

      {/* Login/Signup Modal - Outside main content */}
      {isLoginModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-50 p-4 bg-transparent" role="presentation">
          <div 
            className="rounded-3xl p-8 w-full max-w-md relative shadow-2xl border-2"
            style={{ backgroundColor: "#d2ddc7", borderColor: "#0c5649" }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="auth-modal-title"
          >
            {/* Close Button */}
            <button
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-200 transition-colors"
              onClick={() => setIsLoginModalOpen(false)}
            >
              <X className="w-6 h-6" style={{ color: "#0c5649" }} />
            </button>

            {/* Logo */}
            <div className="flex justify-center mb-6">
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
                <span className="text-2xl font-bold" style={{ color: "#0c5649" }}>
                  KROPIFY
                </span>
              </div>
            </div>

            {/* Title */}
            <h2 id="auth-modal-title" className="text-2xl font-bold text-center mb-6" style={{ color: "#0c5649" }}>
              {isSignUp ? "Create Account" : "Log In"}
            </h2>

            {/* Google Login Button */}
            <button 
              className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-xl border-2 transition-colors mb-4 bg-white hover:bg-[#b5E769]/20"
              style={{ borderColor: "#0c5649", color: "#0c5649" }}
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              <span className="font-medium" style={{ color: '#0c5649' }}>Continue with Google</span>
            </button>

            {/* Divider */}
            <div className="flex items-center mb-4">
              <div className="flex-1 border-t border-gray-300"></div>
              <span className="px-4 text-sm text-gray-500">Or continue with email</span>
              <div className="flex-1 border-t border-gray-300"></div>
            </div>

            {/* Form */}
            <form className="space-y-4">
              {isSignUp && (
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: "#0c5649" }}>
                    Full Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl border-2 transition-colors focus:outline-none"
                    style={{ borderColor: '#0c5649', backgroundColor: '#ffffff' }}
                    onFocus={(e) => { e.currentTarget.style.boxShadow = '0 0 0 3px rgba(12,86,73,0.25)' }}
                    onBlur={(e) => { e.currentTarget.style.boxShadow = 'none' }}
                    placeholder="Enter your full name"
                  />
                </div>
              )}
              
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: "#0c5649" }}>
                  Email Address
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 rounded-xl border-2 transition-colors focus:outline-none"
                  style={{ borderColor: '#0c5649', backgroundColor: '#ffffff' }}
                  onFocus={(e) => { e.currentTarget.style.boxShadow = '0 0 0 3px rgba(12,86,73,0.25)' }}
                  onBlur={(e) => { e.currentTarget.style.boxShadow = 'none' }}
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: "#0c5649" }}>
                  Password
                </label>
                <input
                  type="password"
                  className="w-full px-4 py-3 rounded-xl border-2 transition-colors focus:outline-none"
                  style={{ borderColor: '#0c5649', backgroundColor: '#ffffff' }}
                  onFocus={(e) => { e.currentTarget.style.boxShadow = '0 0 0 3px rgba(12,86,73,0.25)' }}
                  onBlur={(e) => { e.currentTarget.style.boxShadow = 'none' }}
                  placeholder="Enter your password"
                />
              </div>

              {!isSignUp && (
                <div className="text-right">
                  <button
                    type="button"
                    className="text-sm font-medium transition-opacity"
                    style={{ color: '#0c5649' }}
                    onMouseEnter={(e) => e.currentTarget.style.opacity = '0.8'}
                    onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                  >
                    Forgot Password?
                  </button>
                </div>
              )}

              {isSignUp && (
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: "#0c5649" }}>
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    className="w-full px-4 py-3 rounded-xl border-2 transition-colors focus:outline-none"
                    style={{ borderColor: '#0c5649', backgroundColor: '#ffffff' }}
                    onFocus={(e) => { e.currentTarget.style.boxShadow = '0 0 0 3px rgba(12,86,73,0.25)' }}
                    onBlur={(e) => { e.currentTarget.style.boxShadow = 'none' }}
                    placeholder="Confirm your password"
                  />
                </div>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full font-semibold rounded-xl py-4 mt-6 transition-all border-2"
                style={{ backgroundColor: '#0c5649', color: '#ffffff', borderColor: '#0c5649' }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#b5E769'; e.currentTarget.style.color = '#0c5649'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#0c5649'; e.currentTarget.style.color = '#ffffff'; }}
              >
                {isSignUp ? "Sign Up" : "Log In"}
              </Button>
            </form>

            {/* Toggle between Login/Signup */}
            <div className="text-center mt-6">
              <p className="text-gray-600">
                {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
                <button
                  className="font-semibold transition-opacity"
                  style={{ color: '#0c5649' }}
                  onMouseEnter={(e) => e.currentTarget.style.opacity = '0.8'}
                  onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                  onClick={() => setIsSignUp(!isSignUp)}
                >
                  {isSignUp ? "Log In" : "Sign Up"}
                </button>
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
