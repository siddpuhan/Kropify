"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, ChevronLeft, ChevronRight, Play, Pause } from "lucide-react"
import Image from "next/image"
import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth/AuthContext"

export default function HomePage() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const { user, userProfile, loading } = useAuth()
  const [mounted, setMounted] = useState(false)
  const [openFAQ, setOpenFAQ] = useState<number | null>(null)

  // Ensure server and client initial render match to avoid hydration issues
  useEffect(() => {
    setMounted(true)
  }, [])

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

  // Auto-play image gallery
  useEffect(() => {
    if (!isAutoPlaying) return
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % galleryImages.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [galleryImages.length, isAutoPlaying])

  // Do not auto-redirect logged-in users; allow visiting the landing page via Home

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

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index)
  }

  // Removed body scroll lock effect since login modal is removed

  // While deciding redirect (loading auth) show nothing to avoid flicker and hydration mismatch
  if (!mounted || loading) {
    return null
  }

  // Render landing for both guests and logged-in users

  return (
    <>
    {/* Main Content */}
  <div className={`min-h-screen transition-all duration-300 tight-xs relative overflow-hidden`} style={{ backgroundColor: "#d2ddc7" }}>
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-green-600 blur-3xl"></div>
        <div className="absolute bottom-40 right-20 w-40 h-40 rounded-full bg-green-500 blur-3xl"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 rounded-full bg-green-700 blur-2xl"></div>
      </div>
      
      {/* Main Content */}
      <main className="px-4 lg:px-6 py-8 lg:py-12 tight-xs relative z-10">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center lg:items-center min-h-[500px] lg:min-h-[600px]">
            {/* Left Content */}
            <div className="space-y-6 lg:space-y-8 order-2 lg:order-1">
              <div className="space-y-6">
                <h1 className="h1-fluid text-black leading-tight">
                  A better <span style={{ 
                    color: "#0c5649", 
                    textShadow: "0 2px 4px rgba(12, 86, 73, 0.1)"
                  }}>
                    harvest
                  </span><br /> begins with better choices.
                </h1>
                <p className="text-lg sm:text-xl text-gray-700 italic font-light leading-relaxed max-w-md">
                  Turning field insights into stronger yields with precision agriculture.
                </p>
                {/* Decorative line */}
                <div className="w-20 h-1 bg-gradient-to-r from-green-600 to-green-400 rounded-full shadow-sm"></div>
              </div>

              {/* Bottom section with plant image and buttons */}
              <div className="flex flex-col gap-4 lg:gap-6 items-start">
                {/* Enhanced Plant Image Gallery */}
                <div className="w-full max-w-sm h-48 sm:h-56 lg:h-64">
                  <div className="w-full h-full rounded-2xl overflow-hidden relative group shadow-xl border border-white/20 backdrop-blur-sm">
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

                    {/* Gradient overlay for better text readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none"></div>

                    {/* Navigation Controls - Show on hover */}
                    <div className="absolute inset-0 flex items-center justify-between p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button
                        onClick={prevImage}
                        className="flex items-center justify-center w-9 h-9 rounded-full bg-white/90 text-gray-800 hover:bg-white hover:scale-110 transition-all duration-200 shadow-lg backdrop-blur-sm"
                        aria-label="Previous image"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        onClick={nextImage}
                        className="flex items-center justify-center w-9 h-9 rounded-full bg-white/90 text-gray-800 hover:bg-white hover:scale-110 transition-all duration-200 shadow-lg backdrop-blur-sm"
                        aria-label="Next image"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Play/Pause Button */}
                    <button
                      onClick={toggleAutoPlay}
                      className="absolute top-4 right-4 flex items-center justify-center w-9 h-9 rounded-full bg-white/90 text-gray-800 hover:bg-white hover:scale-110 transition-all duration-200 opacity-0 group-hover:opacity-100 shadow-lg backdrop-blur-sm"
                      aria-label={isAutoPlaying ? "Pause slideshow" : "Play slideshow"}
                    >
                      {isAutoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    </button>

                    {/* Image Title Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4">
                      <p className="text-white text-sm font-medium drop-shadow-lg">
                        {galleryImages[currentImageIndex].alt}
                      </p>
                    </div>
                  </div>

                  {/* Image Indicators */}
                  <div className="flex justify-center gap-3 mt-4">
                    {galleryImages.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => goToImage(index)}
                        className={`h-2 rounded-full transition-all duration-300 hover:scale-110 ${
                          index === currentImageIndex
                            ? 'w-8 bg-opacity-100 shadow-md'
                            : 'w-2 bg-opacity-40 hover:bg-opacity-70'
                        }`}
                        style={{ backgroundColor: '#0c5649' }}
                        aria-label={`Go to image ${index + 1}`}
                      />
                    ))}
                  </div>

                  {/* Image Counter */}
                  {/* Image Counter removed as requested */}
                </div>

                {/* Get Started Button - Below plant image - Only show when not logged in */}
                <div className="relative w-full" style={{ height: '56px' }}>
                  {!loading && !user && (
                    <Link href="/login">
                      <Button
                        className="absolute left-0 sm:left-20 text-black font-semibold flex items-center gap-2 border-1 border-black px-8 py-3 w-[170px] h-[50px] bg-[#b5E769] shadow-lg hover:bg-[#f5f5dc] hover:shadow-xl hover:scale-105 transition-all duration-300"
                        style={{ bottom: '-20px', borderRadius: '50px' }}
                      >
                        Get Started
                        <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
                      </Button>
                    </Link>
                  )}
                </div>
              </div>
            </div>

            {/* Right Content - Large Farmer Image */}
            <div className="flex justify-center lg:justify-end order-1 lg:order-2 items-center">
              <div 
                className="relative w-full max-w-[1200px] h-auto"
                style={{
                  aspectRatio: "809/540"
                }}
              >
                <div className="w-full h-full overflow-hidden relative" style={{ borderRadius: "30px" }}>
                  {/* Farmer image */}
                  <Image
                    src="/images/farmer-with-fields.png"
                    alt="Farmer with mobile device"
                    fill
                    className="object-contain object-center"
                  />
                  {/* Enhanced dark green box at the bottom */}
                  <div
                    className="absolute bottom-0 left-0 right-0 h-[15.7%]"
                    style={{
                      background: "linear-gradient(135deg, #0c5649 0%, #0a4a3d 100%)",
                      borderBottomLeftRadius: "30px",
                      borderBottomRightRadius: "30px"
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Features Section */}
      <section className="px-4 lg:px-6 py-12 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="h-1/2" style={{ backgroundColor: "#d2ddc7" }} />
          <div className="h-1/2" style={{ backgroundColor: "#f5f5dc" }} />
        </div>

        {/* Decorative background elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 rounded-full bg-white blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-56 h-56 rounded-full bg-white blur-3xl"></div>
        </div>

        <div className="container-site relative z-10">
          <div className="rounded-[40px] p-8 lg:p-16 shadow-2xl border border-white/10 backdrop-blur-sm" 
            style={{ 
              backgroundColor: "#0c5649",
              background: "linear-gradient(135deg, #0c5649 0%, #0a4a3d 50%, #0c5649 100%)"
            }}>
            <h2 className="h2-fluid mb-12 lg:mb-20 text-center text-[rgba(245,245,220,1)] font-bold tracking-tight">
              Empowering Growth
              <br />
              Through Vision & Values
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
              {/* Crop-Yield Prediction */}
              <div className="group text-center space-y-6 p-6 rounded-2xl transition-all duration-300 hover:bg-white/10 hover:scale-105 cursor-pointer">
                <div className="flex justify-center">
                  <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-all duration-300 group-hover:rotate-6">
                    <svg width="50" height="50" className="lg:w-[60px] lg:h-[60px] group-hover:scale-110 transition-transform duration-300" viewBox="0 0 24 24" fill="none">
                      <rect x="3" y="3" width="4" height="18" fill="white" />
                      <rect x="10" y="8" width="4" height="13" fill="white" />
                      <rect x="17" y="5" width="4" height="16" fill="white" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-xl lg:text-2xl font-bold text-white group-hover:text-[#b5E769] transition-colors duration-300">
                  Crop-Yield Prediction
                </h3>
                <p className="text-gray-300 text-base lg:text-lg leading-relaxed group-hover:text-white transition-colors duration-300">
                  Understand your soil's nutrients and condition with AI-powered analysis.
                </p>
              </div>

              {/* Weather Insights */}
              <div className="group text-center space-y-6 p-6 rounded-2xl transition-all duration-300 hover:bg-white/10 hover:scale-105 cursor-pointer">
                <div className="flex justify-center">
                  <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-all duration-300 group-hover:rotate-6">
                    <svg width="50" height="50" className="lg:w-[60px] lg:h-[60px] group-hover:scale-110 transition-transform duration-300" viewBox="0 0 24 24" fill="none">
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
                </div>
                <h3 className="text-xl lg:text-2xl font-bold text-white group-hover:text-[#b5E769] transition-colors duration-300">
                  Weather Insights
                </h3>
                <p className="text-gray-300 text-base lg:text-lg leading-relaxed group-hover:text-white transition-colors duration-300">
                  Rainfall, temperature, and drought risk predictions in real-time.
                </p>
              </div>

              {/* Soil Health Monitoring */}
              <div className="group text-center space-y-6 p-6 rounded-2xl transition-all duration-300 hover:bg-white/10 hover:scale-105 cursor-pointer md:col-span-2 lg:col-span-1">
                <div className="flex justify-center">
                  <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-all duration-300 group-hover:rotate-6">
                    <svg width="50" height="50" className="lg:w-[60px] lg:h-[60px] group-hover:scale-110 transition-transform duration-300" viewBox="0 0 24 24" fill="none">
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
                </div>
                <h3 className="text-xl lg:text-2xl font-bold text-white group-hover:text-[#b5E769] transition-colors duration-300">
                  Soil Health Monitoring
                </h3>
                <p className="text-gray-300 text-base lg:text-lg leading-relaxed group-hover:text-white transition-colors duration-300">
                  Accurate yield forecasts based on soil, weather, and past data.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Insights Section */}
      <section className="px-4 lg:px-6 py-12 lg:py-16" style={{ backgroundColor: "#f5f5dc" }}>
        <div className="container-site">
          <div className="text-center space-y-4 lg:space-y-6 mb-8 lg:mb-12">
            <h2 className="h2-fluid text-black font-normal">Insights at Your Fingertips</h2>
            <p className="text-lg sm:text-xl max-w-3xl mx-auto text-[rgba(12,86,73,1)] px-4">
              Track soil nutrients, monitor weather, and predict yields with AI-powered insights. Our platform turns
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
      <section className="px-4 lg:px-6 py-12 lg:py-16 relative" style={{ backgroundColor: "#d2ddc7" }}>
        {/* Background decorative elements */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 right-10 w-20 h-20 rounded-full bg-green-600 blur-2xl"></div>
          <div className="absolute bottom-20 left-20 w-32 h-32 rounded-full bg-green-500 blur-3xl"></div>
        </div>
        
        <div className="container-site relative z-10">
          <div className="space-y-8 lg:space-y-12">
            {/* Header Section */}
            <div className="text-center space-y-6 max-w-4xl mx-auto">
              <h2 className="h1-fluid font-bold leading-tight" style={{ color: "#0c5649" }}>
                Got Questions?<br />We've got you covered!
              </h2>
              <p className="text-lg lg:text-xl text-gray-700 max-w-2xl mx-auto">
                If your question isn't answered here, shoot us an email at{" "}
                <a 
                  href="mailto:support@kropify.com" 
                  className="font-semibold text-green-700 hover:text-green-800 transition-colors duration-200 underline decoration-green-400 decoration-2 underline-offset-2"
                >
                  support@kropify.com
                </a>
              </p>
            </div>

            {/* FAQ Accordion */}
            <div className="space-y-4 max-w-5xl mx-auto">
              {/* FAQ Item 1 */}
              <div className="bg-white/80 backdrop-blur-sm shadow-lg rounded-2xl border border-white/50 hover:shadow-xl transition-all duration-300 overflow-hidden">
                <button 
                  onClick={() => toggleFAQ(0)}
                  className="w-full text-left p-6 lg:p-8 flex justify-between items-center group"
                >
                  <div className="flex-1">
                    <h3 className="text-xl lg:text-2xl font-semibold text-gray-900 group-hover:text-green-700 transition-colors duration-200">
                      How accurate are the crop yield predictions?
                    </h3>
                  </div>
                  <div className="ml-4 flex-shrink-0">
                    <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center group-hover:bg-green-200 transition-colors duration-200">
                      <span className={`text-green-700 text-xl font-bold transition-transform duration-200 ${openFAQ === 0 ? 'rotate-45' : ''}`}>
                        {openFAQ === 0 ? '×' : '+'}
                      </span>
                    </div>
                  </div>
                </button>
                <div className={`transition-all duration-300 ease-in-out overflow-hidden ${
                  openFAQ === 0 ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}>
                  <div className="px-6 lg:px-8 pb-6 lg:pb-8 text-gray-700 text-base lg:text-lg leading-relaxed border-t border-gray-100">
                    Our AI-powered crop yield predictions achieve up to 97% accuracy by analyzing soil health, weather patterns, historical data, and satellite imagery. The system continuously learns and improves its predictions based on real-world outcomes.
                  </div>
                </div>
              </div>

              {/* FAQ Item 2 */}
              <div className="bg-white/80 backdrop-blur-sm shadow-lg rounded-2xl border border-white/50 hover:shadow-xl transition-all duration-300 overflow-hidden">
                <button 
                  onClick={() => toggleFAQ(1)}
                  className="w-full text-left p-6 lg:p-8 flex justify-between items-center group"
                >
                  <div className="flex-1">
                    <h3 className="text-xl lg:text-2xl font-semibold text-gray-900 group-hover:text-green-700 transition-colors duration-200">
                      What soil parameters does Kropify monitor?
                    </h3>
                  </div>
                  <div className="ml-4 flex-shrink-0">
                    <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center group-hover:bg-green-200 transition-colors duration-200">
                      <span className={`text-green-700 text-xl font-bold transition-transform duration-200 ${openFAQ === 1 ? 'rotate-45' : ''}`}>
                        {openFAQ === 1 ? '×' : '+'}
                      </span>
                    </div>
                  </div>
                </button>
                <div className={`transition-all duration-300 ease-in-out overflow-hidden ${
                  openFAQ === 1 ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}>
                  <div className="px-6 lg:px-8 pb-6 lg:pb-8 text-gray-700 text-base lg:text-lg leading-relaxed border-t border-gray-100">
                    We monitor key soil parameters including pH levels, nitrogen, phosphorus, potassium content, organic matter, moisture levels, temperature, and microbial activity. This comprehensive analysis provides complete soil health insights.
                  </div>
                </div>
              </div>

              {/* FAQ Item 3 */}
              <div className="bg-white/80 backdrop-blur-sm shadow-lg rounded-2xl border border-white/50 hover:shadow-xl transition-all duration-300 overflow-hidden">
                <button 
                  onClick={() => toggleFAQ(2)}
                  className="w-full text-left p-6 lg:p-8 flex justify-between items-center group"
                >
                  <div className="flex-1">
                    <h3 className="text-xl lg:text-2xl font-semibold text-gray-900 group-hover:text-green-700 transition-colors duration-200">
                      How often is weather data updated?
                    </h3>
                  </div>
                  <div className="ml-4 flex-shrink-0">
                    <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center group-hover:bg-green-200 transition-colors duration-200">
                      <span className={`text-green-700 text-xl font-bold transition-transform duration-200 ${openFAQ === 2 ? 'rotate-45' : ''}`}>
                        {openFAQ === 2 ? '×' : '+'}
                      </span>
                    </div>
                  </div>
                </button>
                <div className={`transition-all duration-300 ease-in-out overflow-hidden ${
                  openFAQ === 2 ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}>
                  <div className="px-6 lg:px-8 pb-6 lg:pb-8 text-gray-700 text-base lg:text-lg leading-relaxed border-t border-gray-100">
                    Weather data is updated in real-time every 15 minutes from multiple meteorological sources. We provide current conditions, hourly forecasts up to 48 hours, and extended forecasts up to 14 days ahead with high accuracy.
                  </div>
                </div>
              </div>

              {/* FAQ Item 4 */}
              <div className="bg-white/80 backdrop-blur-sm shadow-lg rounded-2xl border border-white/50 hover:shadow-xl transition-all duration-300 overflow-hidden">
                <button 
                  onClick={() => toggleFAQ(3)}
                  className="w-full text-left p-6 lg:p-8 flex justify-between items-center group"
                >
                  <div className="flex-1">
                    <h3 className="text-xl lg:text-2xl font-semibold text-gray-900 group-hover:text-green-700 transition-colors duration-200">
                      Can I use Kropify for different crop types?
                    </h3>
                  </div>
                  <div className="ml-4 flex-shrink-0">
                    <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center group-hover:bg-green-200 transition-colors duration-200">
                      <span className={`text-green-700 text-xl font-bold transition-transform duration-200 ${openFAQ === 3 ? 'rotate-45' : ''}`}>
                        {openFAQ === 3 ? '×' : '+'}
                      </span>
                    </div>
                  </div>
                </button>
                <div className={`transition-all duration-300 ease-in-out overflow-hidden ${
                  openFAQ === 3 ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}>
                  <div className="px-6 lg:px-8 pb-6 lg:pb-8 text-gray-700 text-base lg:text-lg leading-relaxed border-t border-gray-100">
                    Yes! Kropify supports over 50+ crop types including cereals (wheat, rice, corn), vegetables, fruits, legumes, and cash crops. Our AI models are specifically trained for each crop type to provide the most accurate predictions and recommendations.
                  </div>
                </div>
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

          {/* Navigation Grid - Streamlined Layout */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-8 lg:mb-12">
            {/* Platform */}
            <div className="space-y-3 lg:space-y-4">
              <h3 className="text-base lg:text-lg font-semibold text-white">Platform</h3>
              <ul className="space-y-2 text-gray-300 text-sm">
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

            {/* Company */}
            <div className="space-y-3 lg:space-y-4">
              <h3 className="text-base lg:text-lg font-semibold text-white">Company</h3>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li>
                  <a href="/about" className="hover:text-white transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="/contact" className="hover:text-white transition-colors">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Careers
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
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Blog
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
              </ul>
            </div>
          </div>

          {/* Bottom Legal Text */}
          <div className="border-t border-gray-800 pt-6 lg:pt-8">
            <div className="text-center space-y-3 text-xs text-gray-400">
              <p>
                © 2025 KROPIFY. All rights reserved. Modern farming solutions with AI-powered insights.
              </p>
              <p>
                <strong>Risk Warning:</strong> Agricultural investments involve risk. Crop yields may be affected by weather, market conditions, and other factors. Past performance does not guarantee future results.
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
