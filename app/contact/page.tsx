"use client"

import { useState, type ReactNode } from "react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { Mail, Headphones, Megaphone, Newspaper, ShieldCheck, Phone, MessageSquare } from "lucide-react"
import { SiteHeader } from "@/components/site-header"

type FieldProps = {
  label: string
  required?: boolean
  children: ReactNode
}

function Field({ label, required, children }: FieldProps) {
  return (
    <label className="block space-y-1.5">
      <span className="text-xs font-semibold tracking-wide uppercase text-emerald-900/80 flex items-center gap-1">
        {label}
        {required && <span className="text-red-500">*</span>}
      </span>
      {children}
    </label>
  )
}

interface InfoCardProps {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>
  title: string
  desc: string
  value: string
}

function InfoCard({ icon: Icon, title, desc, value }: InfoCardProps) {
  return (
    <div className="group relative rounded-2xl p-5 bg-white/70 backdrop-blur ring-1 ring-emerald-900/5 shadow-sm hover:shadow-md transition-shadow overflow-hidden">
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-br from-white/40 to-lime-100/40 transition-opacity" />
      <div className="relative flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-700 text-white shadow">
            <Icon className="w-4.5 h-4.5" />
          </span>
          <div className="font-semibold text-emerald-950 text-sm tracking-wide">{title}</div>
        </div>
        <p className="text-[11px] text-emerald-800 leading-relaxed">{desc}</p>
        <div className="text-xs font-medium text-emerald-900/90 bg-emerald-50/70 rounded px-2 py-1 w-fit mt-1 tracking-wide">
          {value}
        </div>
      </div>
    </div>
  )
}

export default function ContactPage() {
  const { toast } = useToast()
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", phone: "", subject: "", message: "" })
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
  setForm({ firstName: "", lastName: "", email: "", phone: "", subject: "", message: "" })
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
    <div className="relative min-h-screen overflow-hidden">
      <SiteHeader />
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(140deg,#eef3f0_0%,#f5f5dc_60%,#e4efe7_100%)]" />
        <div className="absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full bg-emerald-600/10 blur-3xl" />
        <div className="absolute -bottom-48 -left-36 w-[520px] h-[520px] rounded-full bg-lime-400/10 blur-3xl" />
      </div>
      <div className="container-site py-16 lg:py-24">
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-5">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/60 px-4 py-1 text-[11px] font-medium tracking-wide text-emerald-900 shadow-sm ring-1 ring-emerald-900/10 backdrop-blur">
            <Mail className="w-3.5 h-3.5" /> CONTACT KROPIFY
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-emerald-950 leading-[1.05]">
            Let's grow <span className="text-[#0c5649]">together</span>
          </h1>
          <p className="text-gray-700 text-base sm:text-lg max-w-2xl mx-auto">
            Questions, feedback, partnerships or press – we read everything and usually respond within 24 hours.
          </p>
        </div>
        <div className="grid gap-12 xl:grid-cols-3 items-start">
          <div className="space-y-10 xl:col-span-1 order-2 xl:order-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
              <InfoCard icon={Headphones} title="Support" desc="Help & platform" value="support@kropify.com" />
              <InfoCard icon={Megaphone} title="Feedback" desc="Ideas & UX" value="feedback@kropify.com" />
              <InfoCard icon={Newspaper} title="Media" desc="Press & coverage" value="media@kropify.com" />
              <InfoCard icon={ShieldCheck} title="Security" desc="Report issues" value="security@kropify.com" />
            </div>
            <div className="rounded-2xl p-6 bg-white/70 backdrop-blur shadow-sm ring-1 ring-emerald-900/5 space-y-3">
              <h2 className="text-lg font-semibold text-emerald-900 flex items-center gap-2"><Phone className="w-5 h-5" /> Call us</h2>
              <p className="text-sm text-emerald-800">+1 (321) 221-231</p>
              <p className="text-xs text-emerald-700/80">Weekdays 9am – 6pm (UTC)</p>
            </div>
          </div>
          <div className="xl:col-span-2 order-1 xl:order-2">
            <div className="relative bg-white/80 backdrop-blur rounded-3xl shadow-md ring-1 ring-emerald-900/10 p-6 sm:p-10 overflow-hidden">
              <div className="absolute -top-24 -right-24 w-72 h-72 bg-gradient-to-br from-[#0c5649]/10 to-lime-300/20 rounded-full blur-3xl" />
              <div className="absolute -bottom-28 -left-24 w-80 h-80 bg-gradient-to-tr from-lime-300/20 to-[#0c5649]/10 rounded-full blur-3xl" />
              <div className="relative">
                <h2 className="text-2xl font-semibold mb-2 text-emerald-950 flex items-center gap-2"><MessageSquare className="w-5 h-5" /> Send a Message</h2>
                <p className="text-sm text-emerald-700 mb-6">We usually reply within one business day.</p>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <Field label="First Name" required>
                      <Input name="firstName" placeholder="Jane" value={form.firstName} onChange={handleChange} required />
                    </Field>
                    <Field label="Last Name">
                      <Input name="lastName" placeholder="Doe" value={form.lastName} onChange={handleChange} />
                    </Field>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <Field label="Email" required>
                      <Input type="email" name="email" placeholder="you@farm.com" value={form.email} onChange={handleChange} required />
                    </Field>
                    <Field label="Phone">
                      <Input name="phone" placeholder="Optional" value={form.phone} onChange={handleChange} />
                    </Field>
                  </div>
                  <Field label="Subject">
                    <Input name="subject" placeholder="e.g. Partnership inquiry" value={form.subject} onChange={handleChange} />
                  </Field>
                  <Field label="Message" required>
                    <Textarea name="message" placeholder="How can we help?" value={form.message} onChange={handleChange} className="min-h-[160px] resize-none" maxLength={1020} required />
                    <div className="flex justify-end text-[11px] text-emerald-700/60 mt-1">{form.message.length}/1020</div>
                  </Field>
                  <Button type="submit" disabled={submitting} className="w-full font-semibold rounded-full h-12 text-white shadow hover:shadow-md transition-shadow" style={{ backgroundColor: "#0c5649" }}>
                    {submitting ? "Sending..." : "Send Message"}
                  </Button>
                  <p className="text-[11px] text-emerald-800/70 text-center leading-relaxed">
                    By contacting us, you agree to our <a className="underline" href="#">Terms of Service</a> and
                    <a className="underline ml-1" href="#">Privacy Policy</a>.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
