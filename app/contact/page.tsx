"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  CheckCircle, 
  User, 
  MessageSquare,
  Clock,
  Globe,
  Facebook,
  Linkedin,
  Twitter,
  Instagram,
  FileText,
  Lightbulb,
  HelpCircle,
  Target
} from "lucide-react"

interface ContactFormData {
  name: string
  email: string
  subject: string
  message: string
  phone: string
}

interface FormErrors {
  name?: string
  email?: string
  subject?: string
  message?: string
}

export default function ContactPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
    phone: ""
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = "Name is required"
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters"
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required"
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Please enter a valid email address"
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required"
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required"
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    
    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      toast({
        title: "Please fix the errors",
        description: "Check the highlighted fields and try again.",
        variant: "destructive"
      })
      return
    }

    setIsSubmitting(true)

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      setIsSubmitted(true)
      toast({
        title: "Message sent successfully! 🌱",
        description: "We'll get back to you within 24 hours. Thank you for contacting KROPIFY!"
      })
      
      // Reset form after showing success
      setTimeout(() => {
        setFormData({ name: "", email: "", subject: "", message: "", phone: "" })
        setIsSubmitted(false)
      }, 3000)
      
    } catch (error) {
      toast({
        title: "Something went wrong",
        description: "Please try again later.",
        variant: "destructive"
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const socialLinks = [
    { name: "Facebook", icon: Facebook, url: "https://facebook.com/kropify", color: "hover:text-blue-600" },
    { name: "LinkedIn", icon: Linkedin, url: "https://linkedin.com/company/kropify", color: "hover:text-blue-500" },
    { name: "Twitter", icon: Twitter, url: "https://twitter.com/kropify", color: "hover:text-blue-400" },
    { name: "Instagram", icon: Instagram, url: "https://instagram.com/kropify", color: "hover:text-pink-500" }
  ]

  return (
    <div className="min-h-screen tight-xs" style={{ backgroundColor: "#f5f5dc" }}>
      {/* Header Section */}
      <section className="px-4 lg:px-6 py-12 tight-xs">
        <div className="container-site">
          <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in">
            {/* Decorative Elements */}
            <div className="relative">
              <div className="absolute top-0 left-1/4 w-20 h-20 rounded-full opacity-20 animate-bounce" style={{ backgroundColor: "#0c5649" }}></div>
              <div className="absolute top-10 right-1/4 w-12 h-12 rounded-full opacity-15 animate-pulse" style={{ backgroundColor: "#0c5649" }}></div>
              <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 w-16 h-16 rounded-full opacity-10" style={{ backgroundColor: "#0c5649" }}></div>
            </div>

            {/* Header Content */}
            <div className="space-y-4">
              <div className="inline-flex items-center px-6 py-3 rounded-full border-2 border-opacity-20" style={{ backgroundColor: "#0c5649" + "10", borderColor: "#0c5649" }}>
                <MessageSquare className="w-5 h-5 mr-2" style={{ color: "#0c5649" }} />
                <span className="font-semibold" style={{ color: "#0c5649" }}>Get in Touch</span>
              </div>
              
              <h1 className="h1-fluid font-bold leading-tight" style={{ color: "#0c5649" }}>
                Let's Start the <br />
                <span className="relative">
                  Conversation
                  <div className="absolute -bottom-2 left-0 right-0 h-3 opacity-30 rounded" style={{ backgroundColor: "#0c5649" }}></div>
                </span>
              </h1>
              
              <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
                Whether you need support, want to share feedback, or explore collaboration opportunities, 
                we're here to help you grow. Reach out to us anytime!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="px-4 lg:px-6 py-8 tight-xs">
        <div className="container-site">
          <div className="grid lg:grid-cols-2 gap-4 lg:gap-8 max-w-5xl mx-auto items-start">
            {/* Contact Form - Equal width with sidebar */}
            <div className="order-2 lg:order-1 animate-fade-in-up">
              <div className="bg-white rounded-3xl shadow-2xl p-5 lg:p-6 relative overflow-hidden border" style={{ borderColor: "#0c5649" + "20" }}>
                {/* Enhanced background decoration */}
                <div className="absolute top-0 right-0 w-40 h-40 rounded-full -translate-y-20 translate-x-20 opacity-30" style={{ background: "linear-gradient(135deg, #0c5649" + "20, #0c5649" + "10)" }}></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full translate-y-16 -translate-x-16 opacity-30" style={{ background: "linear-gradient(45deg, #0c5649" + "15, #0c5649" + "05)" }}></div>
                <div className="absolute top-1/2 left-0 w-24 h-24 rounded-full -translate-x-12 opacity-20" style={{ background: "linear-gradient(90deg, #0c5649" + "10, transparent)" }}></div>
                
                {/* Success Overlay - Enhanced */}
                {isSubmitted && (
                  <div className="absolute inset-0 bg-white/95 backdrop-blur-sm flex items-center justify-center z-20 rounded-3xl">
                    <div className="text-center space-y-6 animate-bounce">
                      <div className="relative">
                        <CheckCircle className="w-24 h-24 mx-auto animate-pulse" style={{ color: "#0c5649" }} />
                        <div className="absolute inset-0 rounded-full animate-ping" style={{ backgroundColor: "#0c5649" + "20" }}></div>
                      </div>
                      <div className="space-y-3">
                        <h3 className="h3-fluid" style={{ color: "#0c5649" }}>Message Sent Successfully! 🌱</h3>
                        <p className="text-lg" style={{ color: "#0c5649" + "CC" }}>Thank you for contacting KROPIFY.</p>
                        <p className="text-sm text-gray-600">We'll get back to you within 24 hours.</p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="relative z-10">
                  {/* Form Header */}
                  <div className="text-center mb-5">
                    <div className="flex items-center justify-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: "#0c5649" + "15" }}>
                        <MessageSquare className="w-6 h-6" style={{ color: "#0c5649" }} />
                      </div>
                      <h2 className="h2-fluid" style={{ color: "#0c5649" }}>Send us a Message</h2>
                    </div>
                    <p className="text-gray-600 max-w-md mx-auto">
                      Fill out the form below and we'll get back to you as soon as possible.
                    </p>
                  </div>

                  {/* Form */}
                  <form onSubmit={handleSubmit} className="space-y-3">
                    {/* Name Field */}
                    <div className="space-y-2">
                      <label className="text-sm font-semibold flex items-center gap-2" style={{ color: "#0c5649" }}>
                        <User className="w-4 h-4" />
                        Full Name
                        <span className="text-red-500">*</span>
                      </label>
                      <Input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        className={`h-10 text-base border-2 rounded-xl transition-all duration-300 focus:ring-4 ${
                          errors.name 
                            ? 'border-red-500 focus:border-red-500 focus:ring-red-100' 
                            : 'border-gray-200 focus:border-transparent focus:ring-blue-100'
                        }`}
                        style={{
                          '--tw-ring-color': errors.name ? '#fecaca' : '#0c5649' + '20'
                        } as React.CSSProperties}
                      />
                      {errors.name && (
                        <p className="text-red-500 text-sm flex items-center gap-2">
                          <span className="w-1 h-1 rounded-full bg-red-500"></span>
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email Field */}
                    <div className="space-y-2">
                      <label className="text-sm font-semibold flex items-center gap-2" style={{ color: "#0c5649" }}>
                        <Mail className="w-4 h-4" />
                        Email Address
                        <span className="text-red-500">*</span>
                      </label>
                      <Input
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email address"
                        className={`h-10 text-base border-2 rounded-xl transition-all duration-300 focus:ring-4 ${
                          errors.email 
                            ? 'border-red-500 focus:border-red-500 focus:ring-red-100' 
                            : 'border-gray-200 focus:border-transparent focus:ring-blue-100'
                        }`}
                        style={{
                          '--tw-ring-color': errors.email ? '#fecaca' : '#0c5649' + '20'
                        } as React.CSSProperties}
                      />
                      {errors.email && (
                        <p className="text-red-500 text-sm flex items-center gap-2">
                          <span className="w-1 h-1 rounded-full bg-red-500"></span>
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Phone Field */}
                    <div className="space-y-2">
                      <label className="text-sm font-semibold flex items-center gap-2" style={{ color: "#0c5649" }}>
                        <Phone className="w-4 h-4" />
                        Phone Number
                        <span className="text-gray-400">(optional)</span>
                      </label>
                      <Input
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Enter your phone number"
                        className="h-10 text-base border-2 border-gray-200 rounded-xl transition-all duration-300 focus:border-transparent focus:ring-4"
                        style={{
                          '--tw-ring-color': '#0c5649' + '20'
                        } as React.CSSProperties}
                      />
                    </div>

                    {/* Subject Field */}
                    <div className="space-y-2">
                      <label className="text-sm font-semibold flex items-center gap-2" style={{ color: "#0c5649" }}>
                        <MessageSquare className="w-4 h-4" />
                        Subject
                        <span className="text-red-500">*</span>
                      </label>
                      <Input
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="What's this about?"
                        className={`h-10 text-base border-2 rounded-xl transition-all duration-300 focus:ring-4 ${
                          errors.subject 
                            ? 'border-red-500 focus:border-red-500 focus:ring-red-100' 
                            : 'border-gray-200 focus:border-transparent focus:ring-blue-100'
                        }`}
                        style={{
                          '--tw-ring-color': errors.subject ? '#fecaca' : '#0c5649' + '20'
                        } as React.CSSProperties}
                      />
                      {errors.subject && (
                        <p className="text-red-500 text-sm flex items-center gap-2">
                          <span className="w-1 h-1 rounded-full bg-red-500"></span>
                          {errors.subject}
                        </p>
                      )}
                    </div>

                    {/* Message Field */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-sm font-semibold flex items-center gap-2" style={{ color: "#0c5649" }}>
                          <FileText className="w-4 h-4" />
                          Message
                          <span className="text-red-500">*</span>
                        </label>
                      </div>
                      <Textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your farming needs, questions, or how we can help you..."
                        rows={4}
                        className={`text-base border-2 rounded-xl transition-all duration-300 focus:ring-4 resize-none ${
                          errors.message 
                            ? 'border-red-500 focus:border-red-500 focus:ring-red-100' 
                            : 'border-gray-200 focus:border-transparent focus:ring-blue-100'
                        }`}
                        style={{
                          '--tw-ring-color': errors.message ? '#fecaca' : '#0c5649' + '20'
                        } as React.CSSProperties}
                        maxLength={500}
                      />
                      <div className="flex items-center justify-between">
                        {errors.message && (
                          <p className="text-red-500 text-sm flex items-center gap-2">
                            <span className="w-1 h-1 rounded-full bg-red-500"></span>
                            {errors.message}
                          </p>
                        )}
                        <div className="ml-auto flex items-center gap-2">
                          <p className="text-gray-500 text-sm">
                            {formData.message.length}/500
                          </p>
                          <div className="w-12 h-1 bg-gray-200 rounded-full overflow-hidden">
                            <div 
                              className="h-full transition-all duration-300 rounded-full"
                              style={{ 
                                width: `${(formData.message.length / 500) * 100}%`,
                                backgroundColor: formData.message.length > 400 ? "#ef4444" : "#0c5649"
                              }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-3">
                      <Button
                        type="submit"
                        disabled={isSubmitting || isSubmitted}
                        className={`w-full h-11 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-[1.02] shadow-xl hover:shadow-2xl text-base ${
                          isSubmitting ? 'animate-pulse' : 'hover:shadow-2xl'
                        }`}
                        style={{ 
                          backgroundColor: "#0c5649"
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#0a4a3f"}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "#0c5649"}
                      >
                        {isSubmitting ? (
                          <div className="flex items-center gap-3">
                            <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                            <span>Sending Message...</span>
                          </div>
                        ) : (
                          <div className="flex items-center justify-center gap-3">
                            <Send className="w-5 h-5" />
                            <span>Send Message</span>
                            <div className="w-2 h-2 rounded-full bg-white/20 animate-pulse"></div>
                          </div>
                        )}
                      </Button>
                    </div>
                  </form>
                </div>
              </div>
            </div>

            {/* Enhanced Contact Info Sidebar */}
            <div className="order-1 lg:order-2 space-y-3 lg:space-y-4 animate-slide-in-right">
              {/* Contact Information */}
              <div className="bg-white rounded-3xl shadow-2xl p-5 lg:p-6 border h-fit" style={{ borderColor: "#0c5649" + "20" }}>
                <div className="text-center mb-4">
                  <div className="w-12 h-12 mx-auto mb-3 rounded-full flex items-center justify-center" style={{ backgroundColor: "#0c5649" + "15" }}>
                    <Phone className="w-6 h-6" style={{ color: "#0c5649" }} />
                  </div>
                  <h3 className="text-xl font-bold mb-1" style={{ color: "#0c5649" }}>Contact Information</h3>
                  <p className="text-sm text-gray-600">Get in touch with us directly</p>
                </div>
                
                <div className="space-y-3">
                  {/* Phone */}
                  <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50 transition-colors border" style={{ borderColor: "#0c5649" + "10" }}>
                    <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "#0c5649" + "10" }}>
                      <Phone className="w-5 h-5" style={{ color: "#0c5649" }} />
                    </div>
                    <div>
                      <p className="font-semibold text-base" style={{ color: "#0c5649" }}>+1 (555) 123-4567</p>
                      <p className="text-sm text-gray-600">Mon-Fri, 9 AM - 6 PM</p>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50 transition-colors border" style={{ borderColor: "#0c5649" + "10" }}>
                    <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "#0c5649" + "10" }}>
                      <Mail className="w-5 h-5" style={{ color: "#0c5649" }} />
                    </div>
                    <div>
                      <p className="font-semibold text-base" style={{ color: "#0c5649" }}>hello@kropify.com</p>
                      <p className="text-sm text-gray-600">We reply within 24 hours</p>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50 transition-colors border" style={{ borderColor: "#0c5649" + "10" }}>
                    <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "#0c5649" + "10" }}>
                      <MapPin className="w-5 h-5" style={{ color: "#0c5649" }} />
                    </div>
                    <div>
                      <p className="font-semibold text-base" style={{ color: "#0c5649" }}>123 Farm Tech Avenue</p>
                      <p className="text-sm text-gray-600">Agriculture City, AC 12345</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="bg-white rounded-3xl shadow-2xl p-5 lg:p-6 border h-fit" style={{ borderColor: "#0c5649" + "20" }}>
                <div className="text-center mb-4">
                  <div className="w-12 h-12 mx-auto mb-3 rounded-full flex items-center justify-center" style={{ backgroundColor: "#0c5649" + "15" }}>
                    <Globe className="w-6 h-6" style={{ color: "#0c5649" }} />
                  </div>
                  <h3 className="text-xl font-bold mb-1" style={{ color: "#0c5649" }}>Follow Us</h3>
                  <p className="text-sm text-gray-600">Stay connected on social media</p>
                </div>
                
                <div className="grid grid-cols-2 gap-2">
                  {socialLinks.map((social) => {
                    const IconComponent = social.icon
                    return (
                      <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`group flex flex-col items-center gap-1 p-2 sm:p-3 rounded-xl border transition-all duration-300 hover:shadow-lg transform hover:scale-105 hover:border-gray-300 ${social.color}`}
                        style={{ borderColor: "#0c5649" + "20" }}
                      >
                        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform" style={{ backgroundColor: "#0c5649" + "10" }}>
                          <IconComponent className="w-4 h-4 sm:w-5 sm:h-5" />
                        </div>
                        <span className="font-semibold text-xs sm:text-sm text-gray-700 group-hover:text-gray-900">{social.name}</span>
                      </a>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-4 lg:px-6 py-16 tight-xs">
        <div className="container-site">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center px-6 py-3 rounded-full border-2 border-opacity-20 mb-6" style={{ backgroundColor: "#0c5649" + "10", borderColor: "#0c5649" }}>
                <HelpCircle className="w-5 h-5 mr-2" style={{ color: "#0c5649" }} />
                <span className="font-semibold" style={{ color: "#0c5649" }}>Frequently Asked Questions</span>
              </div>
              <h2 className="h2-fluid font-bold mb-4" style={{ color: "#0c5649" }}>
                Got Questions? We've Got Answers
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Find answers to common questions about KROPIFY and how we can help transform your farming operations.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-2xl p-6 shadow-lg border" style={{ borderColor: "#0c5649" + "10" }}>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "#0c5649" + "15" }}>
                    <span className="text-sm font-bold" style={{ color: "#0c5649" }}>Q</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2" style={{ color: "#0c5649" }}>
                      What makes KROPIFY different from other farming tools?
                    </h3>
                    <p className="text-gray-600">
                      KROPIFY combines AI-powered insights with real-time data to provide personalized recommendations specifically for your farm's unique conditions and goals.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg border" style={{ borderColor: "#0c5649" + "10" }}>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "#0c5649" + "15" }}>
                    <span className="text-sm font-bold" style={{ color: "#0c5649" }}>Q</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2" style={{ color: "#0c5649" }}>
                      How quickly can I see results after using KROPIFY?
                    </h3>
                    <p className="text-gray-600">
                      Most farmers see improvements in their first growing season, with significant optimization benefits becoming apparent within 3-6 months of implementation.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg border" style={{ borderColor: "#0c5649" + "10" }}>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "#0c5649" + "15" }}>
                    <span className="text-sm font-bold" style={{ color: "#0c5649" }}>Q</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2" style={{ color: "#0c5649" }}>
                      How does KROPIFY help with resource management?
                    </h3>
                    <p className="text-gray-600">
                      Our platform provides intelligent recommendations for irrigation, fertilizer application, and pest management, helping you optimize resource usage and reduce costs.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg border" style={{ borderColor: "#0c5649" + "10" }}>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "#0c5649" + "15" }}>
                    <span className="text-sm font-bold" style={{ color: "#0c5649" }}>Q</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2" style={{ color: "#0c5649" }}>
                      Can KROPIFY integrate with my existing farm management system?
                    </h3>
                    <p className="text-gray-600">
                      Yes! KROPIFY offers API integrations and data export capabilities to work seamlessly with your existing farm management systems and tools.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center mt-12">
            <div className="bg-white rounded-3xl p-8 shadow-xl border max-w-2xl mx-auto" style={{ borderColor: "#0c5649" + "20" }}>
              <h3 className="h3-fluid mb-4" style={{ color: "#0c5649" }}>
                Still have questions?
              </h3>
              <p className="text-gray-600 mb-6">
                Our team is here to help you understand how KROPIFY can transform your farming operation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="mailto:hello@kropify.com"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105"
                  style={{ backgroundColor: "#0c5649", color: "white" }}
                >
                  <Mail className="w-5 h-5" />
                  Email Us Directly
                </a>
                <a 
                  href="tel:+15551234567"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold border-2 transition-all duration-300 hover:scale-105 hover:bg-gray-50"
                  style={{ borderColor: "#0c5649", color: "#0c5649" }}
                >
                  <Phone className="w-5 h-5" />
                  Schedule a Call
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}