"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { Label } from "@/components/ui/label"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Mail, Phone, MapPin, Clock, Send, Loader2, MessageSquareText } from "lucide-react"
import BackArrow from "@/components/BackArrow"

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
    <div className="min-h-screen" style={{ backgroundColor: "#d2ddc7" }}>
      <BackArrow />
      <div className="container-site py-12 lg:py-20">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center mb-12 lg:mb-16">
          <Badge
            className="rounded-full px-3 py-1 border"
            style={{ backgroundColor: "#0c5649", color: "#f5f5dc", borderColor: "rgba(0,0,0,0.1)" }}
          >
            We reply within 24 hours
          </Badge>
          <h1 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight text-black">Get in touch</h1>
          <p className="mt-3 text-gray-700 text-base sm:text-lg">Questions, partnerships, or feedback — we’d love to hear from you.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8 lg:gap-12 items-start">
          {/* Left: Form */}
          <Card className="shadow-lg border-[rgba(0,0,0,0.05)]">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-2xl">
                <MessageSquareText className="h-6 w-6" style={{ color: "#0c5649" }} />
                Send us a message
              </CardTitle>
              <CardDescription>Fill out the form and our team will get back to you shortly.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="firstName">First name</Label>
                    <Input
                      id="firstName"
                      name="firstName"
                      placeholder="John"
                      value={form.firstName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="lastName">Last name</Label>
                    <Input
                      id="lastName"
                      name="lastName"
                      placeholder="Doe"
                      value={form.lastName}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="phone">Phone (optional)</Label>
                  <Input
                    id="phone"
                    name="phone"
                    placeholder="+1 555 000 0000"
                    value={form.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="message">How can we help?</Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Share a few details about what you need help with..."
                    value={form.message}
                    onChange={handleChange}
                    className="min-h-[160px] resize-none"
                    maxLength={1020}
                    required
                  />
                  <div className="flex justify-end text-xs text-gray-400">{form.message.length}/1020</div>
                </div>

                <Button
                  type="submit"
                  disabled={submitting}
                  className="w-full font-semibold rounded-full h-12 text-white"
                  style={{ backgroundColor: "#0c5649" }}
                >
                  {submitting ? (
                    <span className="inline-flex items-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin" /> Sending
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-2">
                      <Send className="h-4 w-4" /> Submit
                    </span>
                  )}
                </Button>
                <p className="text-[10px] text-gray-500 text-center leading-relaxed">
                  By contacting us, you agree to our <a className="underline" href="#">Terms of Service</a> and
                  <a className="underline ml-1" href="#">Privacy Policy</a>.
                </p>
              </form>
            </CardContent>
          </Card>

          {/* Right: Contact info & FAQs */}
          <div className="space-y-6">
            <Card className="bg-white/80 border-[rgba(0,0,0,0.05)]">
              <CardHeader className="pb-3">
                <CardTitle>Contact information</CardTitle>
                <CardDescription>Prefer email or phone? We’re available Mon–Fri.</CardDescription>
              </CardHeader>
              <CardContent className="grid sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 rounded-full flex items-center justify-center" style={{ backgroundColor: "rgba(12,86,73,0.1)", color: "#0c5649" }}>
                    <Mail className="h-5 w-5"/>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <a href="mailto:support@kropify.com" className="font-medium hover:underline">support@kropify.com</a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 rounded-full flex items-center justify-center" style={{ backgroundColor: "rgba(12,86,73,0.1)", color: "#0c5649" }}>
                    <Phone className="h-5 w-5"/>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Phone</p>
                    <a href="tel:+1321221231" className="font-medium hover:underline">+1 (321) 221-231</a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 rounded-full flex items-center justify-center" style={{ backgroundColor: "rgba(12,86,73,0.1)", color: "#0c5649" }}>
                    <Clock className="h-5 w-5"/>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Hours</p>
                    <p className="font-medium">Mon–Fri · 9am–6pm (IST)</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 rounded-full flex items-center justify-center" style={{ backgroundColor: "rgba(12,86,73,0.1)", color: "#0c5649" }}>
                    <MapPin className="h-5 w-5"/>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Office</p>
                    <p className="font-medium">Bhubaneswar, Odisha</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/80 border-[rgba(0,0,0,0.05)]">
              <CardHeader className="pb-3">
                <CardTitle>FAQs</CardTitle>
                <CardDescription>Quick answers to common questions.</CardDescription>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger>How fast do you respond?</AccordionTrigger>
                    <AccordionContent>We aim to reply within one business day.</AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-2">
                    <AccordionTrigger>Do I need an account to reach support?</AccordionTrigger>
                    <AccordionContent>No, you can contact us anytime. Having an account helps us assist faster.</AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-3">
                    <AccordionTrigger>Can you provide product demos?</AccordionTrigger>
                    <AccordionContent>Yes — let us know your preferred time and use case in the message.</AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
