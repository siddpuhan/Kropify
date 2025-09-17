"use client"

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

  const initial = (userProfile?.name || user.displayName || user.email || "U").trim().charAt(0).toUpperCase()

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
          className="w-10 h-10 rounded-full flex items-center justify-center border border-black/50 shadow-sm"
          style={{ backgroundColor: "#0c5649" }}
          aria-label="Open profile"
        >
          <span className="text-white font-semibold">
            {initial}
          </span>
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2"><User2 className="w-5 h-5"/> Your Profile</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" value={name} onChange={(e)=>setName(e.target.value)} placeholder="Your name" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="you@example.com" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="currentPassword">Current password</Label>
              <Input id="currentPassword" type="password" value={currentPassword} onChange={(e)=>setCurrentPassword(e.target.value)} placeholder="••••••" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="newPassword">New password</Label>
              <Input id="newPassword" type="password" value={newPassword} onChange={(e)=>setNewPassword(e.target.value)} placeholder="••••••" />
            </div>
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          {success && <p className="text-sm text-green-600">{success}</p>}
        </div>
        <DialogFooter className="flex items-center justify-between gap-3">
          <Button variant="outline" onClick={onSignOut}>
            <LogOut className="w-4 h-4 mr-2"/> Sign out
          </Button>
          <Button onClick={onSave} disabled={saving}>
            {saving ? <><Loader2 className="w-4 h-4 animate-spin mr-2"/>Saving</> : "Save changes"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
