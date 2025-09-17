"use client"

import { User as UserIcon } from "lucide-react";

import { useState } from "react"
import { useAuth } from "@/lib/auth/AuthContext"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Loader2, LogOut, User2 } from "lucide-react"
import { signOutUser, updateUserEmail, updateUserName, updateUserPassword } from "@/lib/auth/authService"

export function UserProfileButton() {
  const { user, userProfile, loading, refreshProfile } = useAuth()
  const [open, setOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string>("")
  const [success, setSuccess] = useState<string>("")

  const [name, setName] = useState(userProfile?.name || "")
  const [email, setEmail] = useState(userProfile?.email || user?.email || "")
  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")

  // Keep form in sync when dialog opens and profile changes
  const handleOpenChange = (val: boolean) => {
    setOpen(val)
    if (val) {
      setName(userProfile?.name || "")
      setEmail(userProfile?.email || user?.email || "")
      setCurrentPassword("")
      setNewPassword("")
      setError("")
      setSuccess("")
    }
  }

  if (loading || !user) return null

  // Avatar in pill shows an icon instead of initial letter

  const onSave = async () => {
    if (!user) return
    setSaving(true)
    setError("")
    setSuccess("")
    try {
      // 1) Name
      if (name && name !== userProfile?.name) {
        await updateUserName(user.uid, name)
      }

      // 2) Email (requires current password)
      if (email && email !== (userProfile?.email || user.email)) {
        if (!currentPassword) throw new Error("Enter current password to change email")
        await updateUserEmail(user.uid, user.email || "", currentPassword, email)
      }

      // 3) Password (requires current password)
      if (newPassword) {
        if (!currentPassword) throw new Error("Enter current password to change password")
        await updateUserPassword(user.email || "", currentPassword, newPassword)
      }

      await refreshProfile()
      setSuccess("Profile updated")
      setTimeout(() => setOpen(false), 700)
    } catch (e: any) {
      setError(e?.message || "Failed to update profile")
    } finally {
      setSaving(false)
    }
  }

  const onSignOut = async () => {
    try {
      await signOutUser()
      setOpen(false)
    } catch (e) {
      // ignore
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <button
          className="h-11 rounded-full flex items-center gap-2 border border-black/50 px-2 pr-4 shadow-sm hover:opacity-90 transition text-white"
          aria-label="Open profile"
          style={{ backgroundColor: "#0c5649" }}
        >
          <span className="w-8 h-8 rounded-full flex items-center justify-center border border-black/50 bg-white">
            <UserIcon className="w-4 h-4 text-black/80" />
          </span>
          <span className="hidden sm:block max-w-[140px] truncate text-white text-sm font-medium">
            {userProfile?.name || user.displayName || user.email || "Profile"}
          </span>
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[520px] border-0 shadow-2xl" style={{ backgroundColor: "#ffffffcc", backdropFilter: "blur(10px)" }}>
        <DialogHeader className="pb-4">
          <DialogTitle className="flex items-center gap-2 text-xl font-semibold" style={{ color: "#0c5649" }}>
            <User2 className="w-6 h-6"/> Your Profile
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-5 py-2">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-sm font-medium" style={{ color: "#0c5649" }}>Name</Label>
            <Input 
              id="name" 
              value={name} 
              onChange={(e)=>setName(e.target.value)} 
              placeholder="Your name"
              className="h-12 rounded-xl border-emerald-200 bg-white/70 backdrop-blur-sm focus:border-emerald-400 focus:ring-emerald-200"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-medium" style={{ color: "#0c5649" }}>Email</Label>
            <Input 
              id="email" 
              type="email" 
              value={email} 
              onChange={(e)=>setEmail(e.target.value)} 
              placeholder="you@example.com"
              className="h-12 rounded-xl border-emerald-200 bg-white/70 backdrop-blur-sm focus:border-emerald-400 focus:ring-emerald-200"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="currentPassword" className="text-sm font-medium" style={{ color: "#0c5649" }}>Current password</Label>
              <Input 
                id="currentPassword" 
                type="password" 
                value={currentPassword} 
                onChange={(e)=>setCurrentPassword(e.target.value)} 
                placeholder="••••••"
                className="h-12 rounded-xl border-emerald-200 bg-white/70 backdrop-blur-sm focus:border-emerald-400 focus:ring-emerald-200"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="newPassword" className="text-sm font-medium" style={{ color: "#0c5649" }}>New password</Label>
              <Input 
                id="newPassword" 
                type="password" 
                value={newPassword} 
                onChange={(e)=>setNewPassword(e.target.value)} 
                placeholder="••••••"
                className="h-12 rounded-xl border-emerald-200 bg-white/70 backdrop-blur-sm focus:border-emerald-400 focus:ring-emerald-200"
              />
            </div>
          </div>
          {error && <p className="text-sm font-medium text-red-600 bg-red-50 px-3 py-2 rounded-lg">{error}</p>}
          {success && <p className="text-sm font-medium text-emerald-600 bg-emerald-50 px-3 py-2 rounded-lg">{success}</p>}
        </div>
        <DialogFooter className="flex items-center justify-between gap-3 pt-4">
          <Button 
            variant="outline" 
            onClick={onSignOut}
            className="rounded-full px-6 py-2 border-emerald-300 text-emerald-700 hover:bg-emerald-50"
          >
            <LogOut className="w-4 h-4 mr-2"/> Sign out
          </Button>
          <Button 
            onClick={onSave} 
            disabled={saving}
            className="rounded-full px-6 py-2 text-white hover:opacity-90"
            style={{ backgroundColor: "#0c5649" }}
          >
            {saving ? <><Loader2 className="w-4 h-4 animate-spin mr-2"/>Saving</> : "Save changes"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
