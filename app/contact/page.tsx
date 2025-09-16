"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import BackArrow from "@/components/BackArrow"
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
  Instagram
} from "lucide-react"

interface ContactFormData {
  name: string
  email: string
  subject: string
  message: string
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
    message: ""
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [focusedField, setFocusedField] = useState<string | null>(null)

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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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
        setFormData({ name: "", email: "", subject: "", message: "" })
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
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-lime-50">
      <BackArrow />

      <div className="container mx-auto px-4 py-12 pt-24">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-green-800 mb-4">
            Get in Touch with <span className="text-green-600">KROPIFY</span>
          </h1>
          <p className="text-lg text-green-700 max-w-2xl mx-auto leading-relaxed">
            Whether you need support, want to share feedback, or explore collaboration opportunities, 
            we're here to help you grow. Reach out to us anytime!
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12 max-w-7xl mx-auto">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl p-8 relative overflow-hidden border border-green-100">
              {/* Background decoration */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full -translate-y-16 translate-x-16 opacity-50"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-lime-100 to-green-100 rounded-full translate-y-12 -translate-x-12 opacity-50"></div>
              
              {/* Success Overlay */}
              {isSubmitted && (
                <div className="absolute inset-0 bg-white/95 backdrop-blur-sm flex items-center justify-center z-10 rounded-2xl">
                  <div className="text-center space-y-4 animate-bounce">
                    <CheckCircle className="w-20 h-20 text-green-500 mx-auto animate-pulse" />
                    <h3 className="text-2xl font-bold text-green-800">Message Sent Successfully! 🌱</h3>
                    <p className="text-green-600">Thank you for contacting KROPIFY. We'll get back to you soon!</p>
                  </div>
                </div>
              )}

              <div className="relative">
                <div className="flex items-center gap-3 mb-6">
                  <MessageSquare className="w-6 h-6 text-green-600" />
                  <h2 className="text-2xl font-bold text-green-800">Send us a Message</h2>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Field */}
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-green-700 flex items-center gap-2">
                      <User className="w-4 h-4" />
                      Full Name *
                    </label>
                    <Input
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      onFocus={() => setFocusedField('name')}
                      onBlur={() => setFocusedField(null)}
                      placeholder="Enter your full name"
                      className={`h-12 transition-all duration-300 ${
                        errors.name 
                          ? 'border-red-500 bg-red-50 focus:ring-red-500' 
                          : focusedField === 'name'
                          ? 'border-green-500 bg-green-50 focus:ring-green-500'
                          : 'border-green-200 focus:border-green-400'
                      }`}
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm animate-pulse">{errors.name}</p>
                    )}
                  </div>

                  {/* Email Field */}
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-green-700 flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      Email Address *
                    </label>
                    <Input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      placeholder="your@email.com"
                      className={`h-12 transition-all duration-300 ${
                        errors.email 
                          ? 'border-red-500 bg-red-50 focus:ring-red-500' 
                          : focusedField === 'email'
                          ? 'border-green-500 bg-green-50 focus:ring-green-500'
                          : 'border-green-200 focus:border-green-400'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm animate-pulse">{errors.email}</p>
                    )}
                  </div>

                  {/* Subject Field */}
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-green-700">
                      Subject *
                    </label>
                    <Input
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      onFocus={() => setFocusedField('subject')}
                      onBlur={() => setFocusedField(null)}
                      placeholder="What's this about?"
                      className={`h-12 transition-all duration-300 ${
                        errors.subject 
                          ? 'border-red-500 bg-red-50 focus:ring-red-500' 
                          : focusedField === 'subject'
                          ? 'border-green-500 bg-green-50 focus:ring-green-500'
                          : 'border-green-200 focus:border-green-400'
                      }`}
                    />
                    {errors.subject && (
                      <p className="text-red-500 text-sm animate-pulse">{errors.subject}</p>
                    )}
                  </div>

                  {/* Message Field */}
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-green-700">
                      Message *
                    </label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      onFocus={() => setFocusedField('message')}
                      onBlur={() => setFocusedField(null)}
                      placeholder="Tell us how we can help you..."
                      rows={6}
                      className={`resize-none transition-all duration-300 ${
                        errors.message 
                          ? 'border-red-500 bg-red-50 focus:ring-red-500' 
                          : focusedField === 'message'
                          ? 'border-green-500 bg-green-50 focus:ring-green-500'
                          : 'border-green-200 focus:border-green-400'
                      }`}
                    />
                    <div className="flex justify-between items-center">
                      {errors.message && (
                        <p className="text-red-500 text-sm animate-pulse">{errors.message}</p>
                      )}
                      <p className="text-green-600 text-sm ml-auto">
                        {formData.message.length}/500
                      </p>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    disabled={isSubmitting || isSubmitted}
                    className={`w-full h-14 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-xl ${
                      isSubmitting ? 'animate-pulse' : ''
                    }`}
                  >
                    {isSubmitting ? (
                      <div className="flex items-center gap-3">
                        <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                        Sending Message...
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <Send className="w-5 h-5" />
                        Send Message
                      </div>
                    )}
                  </Button>
                </form>
              </div>
            </div>
          </div>

          {/* Contact Info & Map */}
          <div className="space-y-8">
            {/* Contact Information */}
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-green-100">
              <h3 className="text-xl font-bold text-green-800 mb-6 flex items-center gap-2">
                <Phone className="w-5 h-5" />
                Contact Information
              </h3>
              
              <div className="space-y-4">
                {/* Phone */}
                <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-green-50 transition-colors">
                  <Phone className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="font-semibold text-green-800">Phone</p>
                    <p className="text-green-600">+1 (555) 123-4567</p>
                    <p className="text-sm text-green-500">Mon-Fri, 9 AM - 6 PM</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-green-50 transition-colors">
                  <Mail className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="font-semibold text-green-800">Email</p>
                    <p className="text-green-600">hello@kropify.com</p>
                    <p className="text-sm text-green-500">We reply within 24 hours</p>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-green-50 transition-colors">
                  <MapPin className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="font-semibold text-green-800">Office Address</p>
                    <p className="text-green-600">123 Farm Tech Avenue</p>
                    <p className="text-green-600">Agriculture City, AC 12345</p>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-green-50 transition-colors">
                  <Clock className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="font-semibold text-green-800">Business Hours</p>
                    <p className="text-green-600">Monday - Friday: 9:00 AM - 6:00 PM</p>
                    <p className="text-green-600">Saturday: 10:00 AM - 4:00 PM</p>
                    <p className="text-green-600">Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-green-100">
              <div className="p-6 bg-green-50">
                <h3 className="text-xl font-bold text-green-800 flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  Find Us Here
                </h3>
              </div>
              <div className="aspect-[4/3] bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center">
                {/* Google Maps Placeholder */}
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.8354345093705!2d-122.42107968468177!3d37.774929279759!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808580a9b7b1b7b7%3A0x8b8b8b8b8b8b8b8b!2sSan%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1234567890123"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-b-2xl"
                />
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-green-100">
              <h3 className="text-xl font-bold text-green-800 mb-6 flex items-center gap-2">
                <Globe className="w-5 h-5" />
                Follow Us
              </h3>
              
              <div className="grid grid-cols-2 gap-4">
                {socialLinks.map((social) => {
                  const IconComponent = social.icon
                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-3 p-3 rounded-lg border border-green-100 hover:border-green-300 transition-all duration-300 hover:shadow-md transform hover:scale-105 ${social.color}`}
                    >
                      <IconComponent className="w-5 h-5" />
                      <span className="font-medium text-green-700">{social.name}</span>
                    </a>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}