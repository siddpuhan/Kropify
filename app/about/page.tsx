"use client"

import Image from "next/image"
import Link from "next/link"
import { CheckCircle2, Sprout, Brain, CloudSun, Smartphone, Languages, Droplets, Bug, LineChart, ArrowRight, Target, Users, Lightbulb } from "lucide-react"
import { SiteHeader } from "@/components/site-header"

export default function AboutPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#f5f5dc" }}>
      <SiteHeader />
      {/* Enhanced Header with gradient and animation */}
      <section className="relative overflow-hidden">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#d2ddc7] via-[#d2ddc7] to-[#b5E769]/30"></div>
        
        {/* Decorative elements */}
        <div className="absolute top-10 left-10 w-20 h-20 rounded-full bg-[#0c5649]/10 animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 rounded-full bg-[#b5E769]/20 animate-pulse delay-1000"></div>
        
        <div className="relative z-10 px-4 lg:px-6 pt-16 pb-12">
          <div className="container-site">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6 animate-fade-in">
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-[#0c5649]/10 border border-[#0c5649]/20">
                  <Target className="w-4 h-4 mr-2" style={{ color: "#0c5649" }} />
                  <span className="text-sm font-medium" style={{ color: "#0c5649" }}>Empowering Farmers with AI</span>
                </div>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                  <span className="text-black">About</span>{" "}
                  <span className="bg-gradient-to-r from-[#0c5649] to-[#0c5649]/80 bg-clip-text text-transparent">KROPIFY</span>
                </h1>
                <p className="text-xl md:text-2xl text-gray-700 leading-relaxed">
                  Building a <span className="font-semibold text-[#0c5649]">farmer-first</span>, trustworthy platform where 
                  technology works simply and reliably—helping you plan better crops, reduce risks, and grow with confidence.
                </p>
                <div className="flex flex-wrap gap-4 pt-4">
                  <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/80">
                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                    <span className="text-sm text-gray-700">AI-Powered</span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/80">
                    <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                    <span className="text-sm text-gray-700">Data-Driven</span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/80">
                    <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                    <span className="text-sm text-gray-700">Farmer-Friendly</span>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-[#0c5649]/20 to-[#b5E769]/20 rounded-3xl transform rotate-3 scale-105"></div>
                <div className="relative overflow-hidden rounded-3xl shadow-2xl bg-white/90 backdrop-blur-sm">
                  <div className="relative w-full h-80 md:h-96">
                    <Image
                      src="/images/farmer-illustration.png"
                      alt="Farmers discussing plans"
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Who we are / Problem / Solution with modern cards */}
      <section className="px-4 lg:px-6 py-16">
        <div className="container-site">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: "#0c5649" }}>Our Foundation</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Understanding the challenge, building the solution</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Users,
                title: "Who We Are",
                content: "KROPIFY is a tech-driven, socially impactful initiative using AI/ML to support farmers with simple, trustworthy crop yield predictions. Our goal is to make advanced technology accessible and useful for every farmer.",
                gradient: "from-blue-500/10 to-cyan-500/10",
                iconColor: "#0c5649"
              },
              {
                icon: Target,
                title: "The Problem", 
                content: "Many farmers must rely on guesswork—leading to crop losses, inefficient water and fertilizer use, and unstable incomes. Weather uncertainty and soil variability make decisions even harder.",
                gradient: "from-red-500/10 to-orange-500/10",
                iconColor: "#dc2626"
              },
              {
                icon: Lightbulb,
                title: "Our Solution",
                content: "KROPIFY blends AI/ML models—Regression, XGBoost, and LSTM—with historical soil and weather datasets to predict yields, analyze soil health, forecast weather impact, and recommend irrigation, fertilizer, and pest management strategies.",
                gradient: "from-green-500/10 to-emerald-500/10", 
                iconColor: "#0c5649"
              }
            ].map((item, index) => (
              <div 
                key={index}
                className={`group relative p-8 rounded-3xl bg-gradient-to-br ${item.gradient} border border-white/20 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 backdrop-blur-sm bg-white/90`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-white/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6 shadow-lg`} style={{ backgroundColor: `${item.iconColor}15` }}>
                    <item.icon className="w-8 h-8" style={{ color: item.iconColor }} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4" style={{ color: "#0c5649" }}>{item.title}</h3>
                  <p className="text-gray-700 leading-relaxed">{item.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Stats with modern design */}
      <section className="px-4 lg:px-6 py-12" style={{ backgroundColor: "#0c5649" }}>
        <div className="container-site">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[rgba(245,245,220,1)] mb-4">Our Impact in Numbers</h2>
            <p className="text-[rgba(245,245,220,0.8)] text-lg">Making a real difference in agricultural communities</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: "Farmers supported", value: "1000+", icon: Users, color: "#b5E769" },
              { label: "Advisors & partners", value: "200+", icon: Target, color: "#60a5fa" },
              { label: "Client satisfaction", value: "95%", icon: CheckCircle2, color: "#34d399" },
              { label: "States/regions reached", value: "15+", icon: LineChart, color: "#fbbf24" },
            ].map((stat, idx) => (
              <div key={idx} className="group relative">
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 rounded-2xl transform rotate-1 group-hover:rotate-2 transition-transform duration-300"></div>
                <div className="relative bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 group-hover:-translate-y-1">
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl mb-4 mx-auto" style={{ backgroundColor: `${stat.color}20` }}>
                    <stat.icon className="w-6 h-6" style={{ color: stat.color }} />
                  </div>
                  <p className="text-4xl font-bold mb-2" style={{ color: "#0c5649" }}>{stat.value}</p>
                  <p className="text-gray-700 text-sm font-medium">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced How it works with interactive design */}
      <section className="px-4 lg:px-6 py-16" style={{ backgroundColor: "#f5f5dc" }}>
        <div className="container-site">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ color: "#0c5649" }}>How It Works</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Simple steps, powerful results</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Sprout, title: "Farmer inputs", desc: "Enter crop, sowing date, and basic soil info.", step: "01", color: "#22c55e" },
              { icon: Brain, title: "Data layer", desc: "Combine historical yield, soil, and weather datasets.", step: "02", color: "#3b82f6" },
              { icon: LineChart, title: "ML predictions", desc: "Models forecast yield and highlight risks.", step: "03", color: "#8b5cf6" },
              { icon: CloudSun, title: "Actionable advice", desc: "Dashboard shows irrigation, fertilizer, and pest alerts in simple language.", step: "04", color: "#f59e0b" },
            ].map((item, i) => (
              <div key={i} className="group relative">
                {/* Connection line for desktop */}
                {i < 3 && (
                  <div className="hidden lg:block absolute top-12 left-full w-8 h-0.5 bg-gradient-to-r from-gray-300 to-transparent z-0"></div>
                )}
                
                <div className="relative bg-white rounded-3xl border border-gray-100 p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group">
                  {/* Step number */}
                  <div className="absolute -top-4 -left-4 w-12 h-12 rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-lg" style={{ backgroundColor: item.color }}>
                    {item.step}
                  </div>
                  
                  {/* Icon container */}
                  <div className="flex justify-center mb-6">
                    <div className={`w-20 h-20 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`} style={{ backgroundColor: `${item.color}15` }}>
                      <item.icon className="w-10 h-10" style={{ color: item.color }} />
                    </div>
                  </div>
                  
                  <h3 className="text-xl lg:text-2xl font-bold mb-4 text-center" style={{ color: "#0c5649" }}>{item.title}</h3>
                  <p className="text-gray-700 text-center leading-relaxed">{item.desc}</p>
                  
                  {/* Hover effect background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent to-gray-50/50 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Impact & Benefits with modern layout */}
      <section className="px-4 lg:px-6 py-16" style={{ backgroundColor: "#d2ddc7" }}>
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div>
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-[#0c5649]/10 border border-[#0c5649]/20 mb-6">
                  <CheckCircle2 className="w-4 h-4 mr-2" style={{ color: "#0c5649" }} />
                  <span className="text-sm font-medium" style={{ color: "#0c5649" }}>Proven Results</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ color: "#0c5649" }}>Impact & Benefits</h2>
                <p className="text-xl text-gray-700 mb-8">Empowering farmers with technology that delivers real, measurable results</p>
              </div>
              
              <div className="space-y-4">
                {[
                  "≥10% productivity gain for many crops",
                  "Cost‑effective—no satellites or on‑farm sensors needed", 
                  "Works on basic smartphones; available in local languages",
                  "Actionable, timely guidance empowers farmers socially and economically",
                  "Supports sustainable practices and environmental care",
                  "Strengthens national food security through smarter planning",
                ].map((point, idx) => (
                  <div key={idx} className="group flex items-start gap-4 p-4 rounded-2xl bg-white/60 backdrop-blur-sm hover:bg-white/80 transition-all duration-300 hover:shadow-lg">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#0c5649] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <CheckCircle2 className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-gray-800 font-medium leading-relaxed">{point}</span>
                  </div>
                ))}
              </div>
              
              <div className="grid grid-cols-2 gap-4 pt-6">
                {[
                  { icon: Smartphone, label: "Offline-friendly tips", color: "#22c55e" },
                  { icon: Languages, label: "Multi-language UI", color: "#3b82f6" },
                  { icon: Droplets, label: "Irrigation schedules", color: "#06b6d4" },
                  { icon: Bug, label: "Pest alerts", color: "#f59e0b" },
                ].map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-white/80 backdrop-blur-sm hover:bg-white transition-all duration-300 hover:shadow-md">
                    <feature.icon className="w-5 h-5 flex-shrink-0" style={{ color: feature.color }} />
                    <span className="text-sm font-medium text-gray-700">{feature.label}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#0c5649]/10 to-[#b5E769]/20 rounded-3xl transform -rotate-3 scale-105"></div>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-white/95 backdrop-blur-sm p-4">
                <div className="relative min-h-[400px] rounded-2xl overflow-hidden">
                  <Image
                    src="/images/farmer-with-fields.png"
                    alt="Farmer using KROPIFY advice in the field"
                    fill
                    className="object-contain object-center"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Vision section with modern design */}
      <section className="relative px-4 lg:px-6 py-20 overflow-hidden" style={{ backgroundColor: "#0c5649" }}>
        {/* Background decoration */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-72 h-72 rounded-full bg-[#b5E769]/10 transform -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-[#b5E769]/10 transform translate-x-1/2 translate-y-1/2"></div>
        </div>
        
        <div className="container-site relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center px-6 py-3 rounded-full bg-[#b5E769]/20 border border-[#b5E769]/30 mb-8">
              <Target className="w-5 h-5 mr-3 text-[#b5E769]" />
              <span className="text-[#b5E769] font-medium">Our Vision</span>
            </div>
            
            <h2 className="text-4xl md:text-6xl font-bold mb-8 text-[rgba(245,245,220,1)] leading-tight">
              Making agriculture <span className="text-[#b5E769]">smarter</span>, <span className="text-[#b5E769]">sustainable</span>, 
              and <span className="text-[#b5E769]">inclusive</span>
            </h2>
            
            <p className="text-xl md:text-2xl leading-relaxed text-[rgba(245,245,220,0.9)] mb-12 max-w-3xl mx-auto">
              Using AI to bring timely insights to every farmer, building resilient livelihoods and a secure food future for all.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link href="/dashboard" className="group">
                <div className="relative overflow-hidden rounded-full">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#b5E769] to-[#a3d65b] transform scale-0 group-hover:scale-100 transition-transform duration-300 rounded-full"></div>
                  <span className="relative px-8 py-4 inline-flex items-center justify-center font-bold text-lg text-black border-2 border-[#b5E769] bg-[#b5E769] hover:bg-transparent hover:text-[#b5E769] transition-all duration-300 rounded-full">
                    Explore the Dashboard
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </span>
                </div>
              </Link>
              
              <Link href="/contact" className="group">
                <span className="px-8 py-4 inline-flex items-center justify-center font-semibold text-lg text-[rgba(245,245,220,1)] border-2 border-[rgba(245,245,220,0.3)] hover:border-[rgba(245,245,220,1)] hover:bg-[rgba(245,245,220,0.1)] transition-all duration-300 rounded-full">
                  Get in Touch
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
