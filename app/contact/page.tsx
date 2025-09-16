"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"

export default function ContactPage() {
  const { toast } = useToast()
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", phone: "", message: "" })
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // Basic validation
    if (!form.firstName || !form.email || !form.message) {
      toast({
        title: "Missing required fields",
        description: "Please fill first name, email and message.",
        variant: "destructive"
      })
      return
    }
    try {
      setSubmitting(true)
      // Simulate API call
      await new Promise(res => setTimeout(res, 1200))
      toast({
        title: "Message sent",
        description: "We'll get back to you shortly."
      })
      setForm({ firstName: "", lastName: "", email: "", phone: "", message: "" })
    } catch (err) {
      toast({
        title: "Something went wrong",
        description: "Please try again in a moment.",
        variant: "destructive"
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(to bottom,#eef3f0,#f5f5dc)" }}>
      <div className="container-site py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Info Panel */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-black">Contact Us</h1>
              <p className="text-gray-700 max-w-xl text-base sm:text-lg leading-relaxed">
                Email, call, or complete the form to learn how Kropify can support your farming journey.
              </p>
              <div className="space-y-2 text-gray-800 text-sm sm:text-base">
                <p className="font-medium">support@kropify.com</p>
                <p className="font-medium">+1 (321) 221-231</p>
                <a href="#" className="underline text-emerald-700 hover:text-emerald-900">Customer Support</a>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4">
              <div className="space-y-2">
                <h3 className="font-semibold text-black">Customer Support</h3>
                <p className="text-sm text-gray-600">We're here to help with any questions about the platform.</p>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold text-black">Feedback & Suggestions</h3>
                <p className="text-sm text-gray-600">Your input helps shape the future of smart farming.</p>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold text-black">Media Inquiries</h3>
                <p className="text-sm text-gray-600">Contact media@kropify.com for press and partnerships.</p>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold text-black">Sales</h3>
                <p className="text-sm text-gray-600">Looking for a tailored plan? Let's talk about your needs.</p>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 sm:p-8 lg:p-10 max-w-lg w-full justify-self-center lg:justify-self-end">
            <h2 className="text-2xl font-semibold mb-2">Get in Touch</h2>
            <p className="text-sm text-gray-600 mb-6">You can reach us anytime</p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  name="firstName"
                  placeholder="First name"
                  value={form.firstName}
                  onChange={handleChange}
                  required
                />
                <Input
                  name="lastName"
                  placeholder="Last name"
                  value={form.lastName}
                  onChange={handleChange}
                />
              </div>
              <Input
                type="email"
                name="email"
                placeholder="Your email"
                value={form.email}
                onChange={handleChange}
                required
              />
              <Input
                name="phone"
                placeholder="Phone number"
                value={form.phone}
                onChange={handleChange}
              />
              <div>
                <Textarea
                  name="message"
                  placeholder="How can we help?"
                  value={form.message}
                  onChange={handleChange}
                  className="min-h-[140px] resize-none"
                  maxLength={1020}
                  required
                />
                <div className="flex justify-end text-xs text-gray-400 mt-1">{form.message.length}/1020</div>
              </div>
              <Button
                type="submit"
                disabled={submitting}
                className="w-full font-semibold rounded-full h-12 text-white"
                style={{ backgroundColor: "#0c5649" }}
              >
                {submitting ? "Sending..." : "Submit"}
              </Button>
              <p className="text-[10px] text-gray-500 text-center leading-relaxed">
                By contacting us, you agree to our <a className="underline" href="#">Terms of Service</a> and
                <a className="underline ml-1" href="#">Privacy Policy</a>.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
