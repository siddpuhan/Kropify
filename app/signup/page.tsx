"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Eye, EyeOff, Loader2 } from "lucide-react"
import { signUpWithEmail } from "@/lib/auth/authService"
import { useAuth } from "@/lib/auth/AuthContext"

export default function SignupPage() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()
  const { user } = useAuth()

  useEffect(() => {
    if (user) router.push("/")
  }, [user, router])

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError("")
    try {
      console.log("Submitting signup with data:", { name, email }); // Debug log
      await signUpWithEmail({ name, email, password })
      router.push("/")
    } catch (err: any) {
      console.error("Signup error:", err); // Debug log
      setError(err.message || "Failed to create account")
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

            <form onSubmit={onSubmit} className="relative space-y-4">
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
              <div className="pt-2">
                <Button type="submit" size="sm" disabled={loading} className="w-full">
                  {loading ? <><Loader2 className="w-4 h-4 animate-spin mr-2" />Creating Account</> : 'Create Account'}
                </Button>
              </div>
            </form>

            {/* Google signup removed */}
          </div>
        </div>
      </div>
    </div>
  )
}