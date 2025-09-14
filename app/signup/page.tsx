"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import { format } from "date-fns"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CalendarIcon, Eye, EyeOff, Loader2 } from "lucide-react"
import { signUpWithEmail, signInWithGoogle } from "@/lib/auth/authService"
import { useAuth } from "@/lib/auth/AuthContext"
import { GoogleAuthButton } from "@/components/GoogleAuthButton"

export default function SignupPage() {
  const [step, setStep] = useState(1)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [farmLocation, setFarmLocation] = useState("")
  const [farmSize, setFarmSize] = useState("")
  const [sowingDate, setSowingDate] = useState<Date | undefined>(undefined)
  const [isSowingCalendarOpen, setIsSowingCalendarOpen] = useState(false)
  const [irrigationType, setIrrigationType] = useState<string>("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()
  const { user } = useAuth()

  // Simple preset heights for smooth container resize (approx per step)
  const stepHeights = [340, 430, 260]
  const currentHeight = stepHeights[step - 1]

  useEffect(() => {
    if (user) router.push("/")
  }, [user, router])

  const irrigationOptions = [
    "Surface irrigation",
    "Drip irrigation",
    "Sprinkler irrigation",
    "Center pivot irrigation",
    "Furrow irrigation",
    "Flood irrigation",
    "Subsurface drip irrigation (SDI)",
    "Manual watering",
  ]

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError("")
    try {
      await signUpWithEmail({
        name,
        email,
        password,
        farmLocation: farmLocation || undefined,
        farmSize: farmSize || undefined,
        sowingDate,
        irrigationType: irrigationType || undefined,
      })
      router.push("/")
    } catch (err: any) {
      setError(err.message || "Failed to create account")
    } finally {
      setLoading(false)
    }
  }

  async function handleGoogleSignUp() {
    setLoading(true)
    setError("")
    try {
      await signInWithGoogle()
      router.push("/")
    } catch (err: any) {
      setError(err.message || "Failed to sign up with Google")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      <div className="w-full max-w-5xl rounded-3xl overflow-hidden shadow-2xl border border-emerald-200/50 backdrop-blur-sm bg-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Illustration */}
          <div className="relative hidden lg:block bg-gradient-to-br from-emerald-100 to-green-200 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-600/20 to-transparent" />
            <Image src="/images/1.png" alt="Farm illustration" fill className="object-cover" priority />
          </div>

          {/* Form panel */}
          <div className="p-6 sm:p-8 lg:p-10 bg-gradient-to-br from-emerald-900 via-teal-800 to-green-900 relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-200 to-green-300 bg-clip-text text-transparent mb-1">Join Kropify</h1>
                <p className="text-emerald-200/80 text-xs">Create your farming account</p>
              </div>
              <Link href="/" className="text-xs text-emerald-300 hover:text-green-200 underline-offset-4 hover:underline">← Home</Link>
            </div>
            <div className="mb-4 p-2 bg-emerald-800/30 rounded-xl border border-emerald-600/30">
              <p className="text-emerald-100 text-xs text-center">Already have an account? <Link href="/login" className="text-green-300 hover:text-green-200 font-semibold underline-offset-4 hover:underline">Sign in</Link></p>
            </div>
            {error && (
              <div className="mb-3 p-2 bg-red-500/20 border border-red-400/40 rounded-lg">
                <p className="text-red-200 text-xs text-center">{error}</p>
              </div>
            )}

            <form onSubmit={onSubmit} className="relative">
              {/* Animated height wrapper */}
              <div
                className="relative transition-[height] duration-500 ease-in-out"
                style={{ height: currentHeight }}
              >
                {/* Step 1 */}
                <div className={`absolute inset-0 transition-opacity duration-500 ${step === 1 ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-emerald-100 text-xs uppercase tracking-wider">Full Name</Label>
                      <Input id="name" value={name} onChange={(e)=>setName(e.target.value)} placeholder="Your name" required disabled={loading} className="h-10" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-emerald-100 text-xs uppercase tracking-wider">Email</Label>
                      <Input id="email" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="you@example.com" required disabled={loading} className="h-10" />
                    </div>
                    <div className="space-y-2 relative">
                      <Label htmlFor="password" className="text-emerald-100 text-xs uppercase tracking-wider">Password</Label>
                      <Input id="password" type={showPassword? 'text':'password'} value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="••••••" required className="h-10 pr-9" />
                      <button type="button" onClick={()=>setShowPassword(s=>!s)} className="absolute right-2 top-[30px] text-gray-300 hover:text-white" aria-label={showPassword? 'Hide password':'Show password'}>{showPassword? <EyeOff className="w-4 h-4"/>:<Eye className="w-4 h-4"/>}</button>
                    </div>
                  </div>
                </div>
                {/* Step 2 */}
                <div className={`absolute inset-0 transition-opacity duration-500 ${step === 2 ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="farmLocation" className="text-emerald-100 text-xs uppercase tracking-wider">Farm Location</Label>
                      <Input id="farmLocation" value={farmLocation} onChange={(e)=>setFarmLocation(e.target.value)} placeholder="City, State / District" className="h-10" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="farmSize" className="text-emerald-100 text-xs uppercase tracking-wider">Farm Size</Label>
                      <Input id="farmSize" value={farmSize} onChange={(e)=>setFarmSize(e.target.value)} placeholder="e.g. 5 acres" className="h-10" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-emerald-100 text-xs uppercase tracking-wider">Sowing Date</Label>
                      <Popover open={isSowingCalendarOpen} onOpenChange={setIsSowingCalendarOpen}>
                        <PopoverTrigger asChild>
                          <Button type="button" variant="outline" className="w-full h-10 justify-between" onClick={()=>setIsSowingCalendarOpen(o=>!o)}>
                            {sowingDate ? format(sowingDate,'PPP') : 'Select date'}
                            <CalendarIcon className="w-4 h-4" />
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent side="bottom" align="start" className="w-auto p-2 bg-white">
                          <Calendar mode="single" selected={sowingDate} onSelect={(d)=>{setSowingDate(d); if(d) setIsSowingCalendarOpen(false)}} disabled={(d)=> d> new Date() || d < new Date('1900-01-01')} initialFocus />
                        </PopoverContent>
                      </Popover>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-emerald-100 text-xs uppercase tracking-wider">Irrigation Type</Label>
                      <Select value={irrigationType} onValueChange={setIrrigationType}>
                        <SelectTrigger className="h-10"><SelectValue placeholder="Select method" /></SelectTrigger>
                        <SelectContent>{irrigationOptions.map(o=> <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
                {/* Step 3 */}
                <div className={`absolute inset-0 transition-opacity duration-500 ${step === 3 ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                  <div className="space-y-3 text-emerald-100">
                    <h2 className="text-lg font-semibold">Review your details</h2>
                    <ul className="text-xs space-y-1">
                      <li><b>Name:</b> {name || '-'}</li>
                      <li><b>Email:</b> {email || '-'}</li>
                      <li><b>Farm Location:</b> {farmLocation || '-'}</li>
                      <li><b>Farm Size:</b> {farmSize || '-'}</li>
                      <li><b>Sowing Date:</b> {sowingDate ? format(sowingDate,'PPP') : '-'}</li>
                      <li><b>Irrigation:</b> {irrigationType || '-'}</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <div className="mt-6 flex items-center justify-between">
                {step > 1 && <Button type="button" variant="outline" size="sm" onClick={()=>setStep(s=>s-1)} disabled={loading}>Back</Button>}
                <div className="flex-1" />
                {step < 3 && <Button type="button" size="sm" onClick={()=>setStep(s=>s+1)} disabled={loading}>Next</Button>}
                {step === 3 && <Button type="submit" size="sm" disabled={loading}>{loading ? <><Loader2 className="w-4 h-4 animate-spin mr-2" />Saving</> : 'Create Account'}</Button>}
              </div>
            </form>

            {/* Google signup option removed as requested */}
          </div>
        </div>
      </div>
    </div>
  )
}