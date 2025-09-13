"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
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

export default function SignupPage() {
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

  // Redirect if already logged in
  if (user) {
    router.push("/")
    return null
  }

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
      const signupData = {
        name,
        email,
        password,
        farmLocation: farmLocation || undefined,
        farmSize: farmSize || undefined,
        sowingDate,
        irrigationType: irrigationType || undefined,
      }

      await signUpWithEmail(signupData)
      router.push("/") // Redirect to home page after successful signup
    } catch (error: any) {
      setError(error.message || "Failed to create account")
    } finally {
      setLoading(false)
    }
  }

  async function handleGoogleSignUp() {
    setLoading(true)
    setError("")

    try {
      await signInWithGoogle()
      router.push("/") // Redirect to home page after successful signup
    } catch (error: any) {
      setError(error.message || "Failed to sign up with Google")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-green-200/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-teal-200/15 rounded-full blur-3xl animate-bounce"></div>
      </div>
      
      <div className="w-full max-w-7xl rounded-3xl overflow-hidden shadow-2xl border border-emerald-200/50 backdrop-blur-sm bg-white/10 transform hover:scale-[1.01] transition-all duration-500">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Left Illustration Panel */}
          <div className="relative hidden lg:block bg-gradient-to-br from-emerald-100 to-green-200 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-600/20 to-transparent"></div>
            <Image
              src="/images/farmer-illustration.png"
              alt="Farmer illustration"
              fill
              className="object-cover transform hover:scale-105 transition-transform duration-700"
              priority
            />
            {/* Floating elements */}
            <div className="absolute top-8 left-8 w-16 h-16 bg-green-400/30 rounded-full blur-xl animate-bounce"></div>
            <div className="absolute bottom-12 right-12 w-20 h-20 bg-emerald-300/20 rounded-full blur-2xl animate-pulse"></div>
            <div className="absolute top-1/3 right-8 w-12 h-12 bg-teal-400/25 rounded-full blur-lg animate-pulse delay-500"></div>
          </div>

          {/* Right Form Panel */}
          <div className="p-6 sm:p-10 lg:p-12 bg-gradient-to-br from-emerald-900 via-teal-800 to-green-900 relative overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)`,
                backgroundSize: '20px 20px'
              }}></div>
            </div>
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-6 animate-fade-in">
                <div>
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-200 to-green-300 bg-clip-text text-transparent mb-2">
                    Join Kropify
                  </h1>
                  <p className="text-emerald-200/80 text-sm">Create your farming account</p>
                </div>
                <Link 
                  href="/" 
                  className="text-sm text-emerald-300 hover:text-green-200 transition-all duration-300 hover:underline decoration-2 underline-offset-4"
                >
                  ← Back to Home
                </Link>
              </div>

              <div className="mb-6 p-4 bg-emerald-800/30 rounded-2xl border border-emerald-600/30 backdrop-blur-sm">
                <p className="text-emerald-100 text-sm text-center">
                  Already have an account?{" "}
                  <Link 
                    href="/login" 
                    className="text-green-300 hover:text-green-200 font-semibold transition-all duration-300 hover:underline decoration-2 underline-offset-4"
                  >
                    Sign in
                  </Link>
                </p>
              </div>

              <form onSubmit={onSubmit} className="space-y-5 animate-fade-in-up">
                {/* Error Message */}
                {error && (
                  <div className="p-4 bg-red-500/20 border border-red-400/50 rounded-xl">
                    <p className="text-red-200 text-sm text-center">{error}</p>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Name */}
                  <div className="space-y-3 group">
                    <Label htmlFor="name" className="text-emerald-100 font-medium text-sm uppercase tracking-wider">
                      Full Name
                    </Label>
                    <div className="relative">
                      <Input
                        id="name"
                        placeholder="Enter your full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="h-12 bg-white/95 border-2 border-emerald-600/30 rounded-xl text-gray-800 placeholder:text-gray-500 focus:border-green-400 focus:ring-4 focus:ring-green-400/20 transition-all duration-300 hover:bg-white hover:shadow-lg"
                        required
                        disabled={loading}
                      />
                      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-green-400/10 to-emerald-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-3 group">
                    <Label htmlFor="email" className="text-emerald-100 font-medium text-sm uppercase tracking-wider">
                      Email Address
                    </Label>
                    <div className="relative">
                      <Input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="h-12 bg-white/95 border-2 border-emerald-600/30 rounded-xl text-gray-800 placeholder:text-gray-500 focus:border-green-400 focus:ring-4 focus:ring-green-400/20 transition-all duration-300 hover:bg-white hover:shadow-lg"
                        required
                        disabled={loading}
                      />
                      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-green-400/10 to-emerald-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                    </div>
                  </div>
                </div>

                {/* Password */}
                <div className="space-y-3 group">
                  <Label htmlFor="password" className="text-emerald-100 font-medium text-sm uppercase tracking-wider">
                    Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Create a strong password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="h-12 bg-white/95 border-2 border-emerald-600/30 rounded-xl text-gray-800 placeholder:text-gray-500 focus:border-green-400 focus:ring-4 focus:ring-green-400/20 transition-all duration-300 hover:bg-white hover:shadow-lg pr-12"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      className="absolute inset-y-0 right-0 px-4 flex items-center text-gray-600 hover:text-gray-800 transition-colors duration-200"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-green-400/10 to-emerald-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Farm Location */}
                  <div className="space-y-3 group">
                    <Label htmlFor="farmLocation" className="text-emerald-100 font-medium text-sm uppercase tracking-wider">
                      Farm Location
                    </Label>
                    <div className="relative">
                      <Input
                        id="farmLocation"
                        placeholder="City, State / District"
                        value={farmLocation}
                        onChange={(e) => setFarmLocation(e.target.value)}
                        className="h-12 bg-white/95 border-2 border-emerald-600/30 rounded-xl text-gray-800 placeholder:text-gray-500 focus:border-green-400 focus:ring-4 focus:ring-green-400/20 transition-all duration-300 hover:bg-white hover:shadow-lg"
                      />
                      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-green-400/10 to-emerald-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                    </div>
                  </div>

                  {/* Farm Size */}
                  <div className="space-y-3 group">
                    <Label htmlFor="farmSize" className="text-emerald-100 font-medium text-sm uppercase tracking-wider">
                      Farm Size
                    </Label>
                    <div className="relative">
                      <Input
                        id="farmSize"
                        placeholder="e.g., 5 acres or 2 hectares"
                        value={farmSize}
                        onChange={(e) => setFarmSize(e.target.value)}
                        className="h-12 bg-white/95 border-2 border-emerald-600/30 rounded-xl text-gray-800 placeholder:text-gray-500 focus:border-green-400 focus:ring-4 focus:ring-green-400/20 transition-all duration-300 hover:bg-white hover:shadow-lg"
                      />
                      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-green-400/10 to-emerald-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Sowing Date */}
                  <div className="space-y-3 group">
                    <Label className="text-emerald-100 font-medium text-sm uppercase tracking-wider">
                      Sowing Date
                    </Label>
                    <Popover open={isSowingCalendarOpen} onOpenChange={setIsSowingCalendarOpen}>
                      <PopoverTrigger asChild>
                        <Button
                          type="button"
                          variant="outline"
                          aria-label="Pick sowing date"
                          onClick={() => {
                            console.log('Calendar button clicked, current state:', isSowingCalendarOpen)
                            setIsSowingCalendarOpen(!isSowingCalendarOpen)
                          }}
                          className="w-full h-12 justify-between bg-white/95 border-2 border-emerald-600/30 rounded-xl text-gray-800 font-normal hover:bg-white hover:shadow-lg focus:border-green-400 focus:ring-4 focus:ring-green-400/20 transition-all duration-300"
                        >
                          {sowingDate ? format(sowingDate, "PPP") : "Select sowing date"}
                          <CalendarIcon className="w-5 h-5 opacity-70" />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent 
                        className="w-auto p-4 bg-white border border-gray-300 shadow-2xl z-[9999] rounded-lg" 
                        align="start"
                        side="bottom"
                        sideOffset={5}
                      >
                        <div className="space-y-3">
                          <h3 className="text-sm font-medium text-gray-900">Select sowing date</h3>
                          <Calendar
                            mode="single"
                            selected={sowingDate}
                            onSelect={(date) => {
                              console.log('Date selected:', date)
                              setSowingDate(date)
                              if (date) {
                                setIsSowingCalendarOpen(false)
                              }
                            }}
                            disabled={(date) =>
                              date > new Date() || date < new Date("1900-01-01")
                            }
                            initialFocus
                            className="rounded-md"
                          />
                        </div>
                      </PopoverContent>
                    </Popover>
                  </div>

                  {/* Irrigation Type */}
                  <div className="space-y-3 group">
                    <Label className="text-emerald-100 font-medium text-sm uppercase tracking-wider">
                      Irrigation Type
                    </Label>
                    <Select value={irrigationType} onValueChange={setIrrigationType}>
                      <SelectTrigger className="w-full h-12 bg-white/95 border-2 border-emerald-600/30 rounded-xl text-gray-800 hover:bg-white hover:shadow-lg focus:border-green-400 focus:ring-4 focus:ring-green-400/20 transition-all duration-300">
                        <SelectValue placeholder="Select irrigation method" />
                      </SelectTrigger>
                      <SelectContent className="bg-white/95 backdrop-blur-sm border-emerald-200 rounded-xl">
                        {irrigationOptions.map((opt) => (
                          <SelectItem 
                            key={opt} 
                            value={opt}
                            className="hover:bg-emerald-50 focus:bg-emerald-100 rounded-lg"
                          >
                            {opt}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full h-14 font-bold text-lg rounded-xl bg-gradient-to-r from-green-400 to-emerald-500 hover:from-green-500 hover:to-emerald-600 text-white border-0 shadow-xl hover:shadow-2xl transform hover:scale-[1.02] transition-all duration-300 relative overflow-hidden group mt-8 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin mr-2" />
                      Creating Account...
                    </>
                  ) : (
                    <>
                      <span className="relative z-10">Create Account</span>
                      <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-emerald-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </>
                  )}
                </Button>

                {/* Divider */}
                <div className="flex items-center justify-center py-6">
                  <div className="flex-1 h-px bg-gradient-to-r from-transparent via-emerald-600/50 to-transparent"></div>
                  <span className="px-6 text-emerald-200 text-sm font-medium">or continue with</span>
                  <div className="flex-1 h-px bg-gradient-to-r from-transparent via-emerald-600/50 to-transparent"></div>
                </div>

                {/* Google Signup */}
                <Button 
                  type="button" 
                  onClick={handleGoogleSignUp}
                  disabled={loading}
                  variant="outline" 
                  className="w-full h-14 bg-white hover:bg-gray-50 border-2 border-gray-200 hover:border-gray-300 rounded-xl transition-all duration-300 hover:shadow-lg transform hover:scale-[1.02] group disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <div className="flex items-center justify-center space-x-3">
                      <div className="w-6 h-6 bg-gradient-to-r from-red-500 via-yellow-500 to-blue-500 rounded-sm flex items-center justify-center text-white font-bold text-xs">
                        G
                      </div>
                      <span className="font-semibold text-gray-700 group-hover:text-gray-900">Continue with Google</span>
                    </div>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}