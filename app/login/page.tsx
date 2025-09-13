"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Eye, EyeOff, Loader2 } from "lucide-react"
import { signInWithEmail, signInWithGoogle } from "@/lib/auth/authService"
import { useAuth } from "@/lib/auth/AuthContext"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()
  const { user } = useAuth()

  // Redirect if already logged in
  if (user) {
    router.push("/")
    return null
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      await signInWithEmail(email, password)
      router.push("/") // Redirect to home page after successful login
    } catch (error: any) {
      setError(error.message || "Failed to sign in")
    } finally {
      setLoading(false)
    }
  }

  async function handleGoogleSignIn() {
    setLoading(true)
    setError("")

    try {
      await signInWithGoogle()
      router.push("/") // Redirect to home page after successful login
    } catch (error: any) {
      setError(error.message || "Failed to sign in with Google")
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
      </div>
      
      <div className="w-full max-w-6xl rounded-3xl overflow-hidden shadow-2xl border border-emerald-200/50 backdrop-blur-sm bg-white/10 transform hover:scale-[1.01] transition-all duration-500">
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
          </div>

          {/* Right Form Panel */}
          <div className="p-8 sm:p-12 lg:p-16 bg-gradient-to-br from-emerald-900 via-teal-800 to-green-900 relative overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)`,
                backgroundSize: '20px 20px'
              }}></div>
            </div>
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-8 animate-fade-in">
                <div>
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-200 to-green-300 bg-clip-text text-transparent mb-2">
                    Welcome Back
                  </h1>
                  <p className="text-emerald-200/80 text-sm">Sign in to your account</p>
                </div>
                <Link 
                  href="/" 
                  className="text-sm text-emerald-300 hover:text-green-200 transition-all duration-300 hover:underline decoration-2 underline-offset-4"
                >
                  ← Back to Home
                </Link>
              </div>

              <div className="mb-8 p-4 bg-emerald-800/30 rounded-2xl border border-emerald-600/30 backdrop-blur-sm">
                <p className="text-emerald-100 text-sm text-center">
                  Don&apos;t have an account?{" "}
                  <Link 
                    href="/signup" 
                    className="text-green-300 hover:text-green-200 font-semibold transition-all duration-300 hover:underline decoration-2 underline-offset-4"
                  >
                    Create an account
                  </Link>
                </p>
              </div>

              <form onSubmit={onSubmit} className="space-y-6 animate-fade-in-up">
                {/* Error Message */}
                {error && (
                  <div className="p-4 bg-red-500/20 border border-red-400/50 rounded-xl">
                    <p className="text-red-200 text-sm text-center">{error}</p>
                  </div>
                )}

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

                {/* Password */}
                <div className="space-y-3 group">
                  <Label htmlFor="password" className="text-emerald-100 font-medium text-sm uppercase tracking-wider">
                    Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="h-12 bg-white/95 border-2 border-emerald-600/30 rounded-xl text-gray-800 placeholder:text-gray-500 focus:border-green-400 focus:ring-4 focus:ring-green-400/20 transition-all duration-300 hover:bg-white hover:shadow-lg pr-12"
                      required
                      disabled={loading}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      className="absolute inset-y-0 right-0 px-4 flex items-center text-gray-600 hover:text-gray-800 transition-colors duration-200"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      disabled={loading}
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-green-400/10 to-emerald-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                  </div>
                </div>

                {/* Forgot Password */}
                <div className="text-right">
                  <a href="#" className="text-emerald-300 hover:text-green-200 text-sm transition-colors duration-300 hover:underline decoration-2 underline-offset-4">
                    Forgot your password?
                  </a>
                </div>

                {/* Login Button */}
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full h-14 font-bold text-lg rounded-xl bg-gradient-to-r from-green-400 to-emerald-500 hover:from-green-500 hover:to-emerald-600 text-white border-0 shadow-xl hover:shadow-2xl transform hover:scale-[1.02] transition-all duration-300 relative overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin mr-2" />
                      Signing In...
                    </>
                  ) : (
                    <>
                      <span className="relative z-10">Sign In</span>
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

                {/* Google Login */}
                <Button 
                  type="button" 
                  onClick={handleGoogleSignIn}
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