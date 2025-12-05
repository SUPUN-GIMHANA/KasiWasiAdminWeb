"use client"

import React, { useState, useRef } from "react"
import { useRouter } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Upload, User } from "lucide-react"

export type User = {
  id: number
  firstName: string
  lastName: string
  dob: string
  email: string
  phoneCountryCode: string
  phoneNumber: string
  profilePic: string
  emailVerified: boolean
  phoneVerified: boolean
  createdAt: string
  updatedAt: string
  role: string
  status: string
}

interface UserProfileProps {
  user: User
  trigger?: React.ReactNode
  isOpen?: boolean
  onOpenChange?: (open: boolean) => void
}

export default function UserProfile({ user, trigger, isOpen, onOpenChange }: UserProfileProps) {
  const router = useRouter()
  const [formData, setFormData] = useState<User>(user)
  const [profileImage, setProfileImage] = useState(user.profilePic)
  const [isUploading, setIsUploading] = useState(false)
  const [open, setOpen] = useState(isOpen || false)

  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const handleOpenChange = (newOpen: boolean) => {
    setOpen(newOpen)
    onOpenChange?.(newOpen)

    if (newOpen) {
      router.push(`?profile=${user.id}`, { scroll: false })
    } else {
      router.push("/user-management")
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }))
  }

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const allowedTypes = ["image/jpeg", "image/jpg", "image/png"]
    if (!allowedTypes.includes(file.type)) {
      alert("Please select a valid image file (JPEG or PNG)")
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("File size must be less than 5MB")
      return
    }

    setIsUploading(true)

    const reader = new FileReader()
    reader.onloadend = () => {
      setProfileImage(reader.result as string)
      setFormData((prev) => ({ ...prev, profilePic: reader.result as string }))
      setIsUploading(false)
    }
    reader.readAsDataURL(file)
  }

  const openFilePicker = () => {
    fileInputRef.current?.click()
  }

  const removeImage = () => {
    setProfileImage("")
    setFormData((prev) => ({ ...prev, profilePic: "" }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form data submitted:", formData)
    router.push("/user-management")
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto [&>button]:cursor-pointer">
        <DialogHeader>
          <DialogTitle className="text-2xl ">User Profile</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 ">
          <div className="flex flex-col items-center gap-4 ">
            <div className="relative ">
              <div className="w-24 h-24 rounded-full border-2 border-gray-200 overflow-hidden bg-gray-100">
                {profileImage ? (
                  <img
                    src={profileImage}
                    alt="Profile Picture"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <User className="w-8 h-8 text-gray-400" />
                  </div>
                )}
              </div>

              {isUploading && (
                <div className="absolute inset-0 bg-black bg-opacity-50 rounded-full flex items-center justify-center ">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                </div>
              )}
            </div>

            <div className="flex gap-2">
                <input
                  type="file"
                  accept="image/*"
                  ref={fileInputRef}
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2 cursor-pointer"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploading}
                >
                  <Upload className="w-4 h-4 " />
                  Upload
                </Button>

              {profileImage && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={removeImage}
                  disabled={isUploading}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  Remove
                </Button>
              )}
            </div>

            <p className="text-xs text-gray-500 text-center">
              JPEG, JPG or PNG. Max size 5MB.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="firstName">First Name</Label>
              <Input
                id="firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="First Name"
              />
            </div>
            <div>
              <Label htmlFor="lastName">Last Name</Label>
              <Input
                id="lastName"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Last Name"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="dob">Date of Birth</Label>
            <Input
              id="dob"
              type="date"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
            />
          </div>

          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="user@example.com"
            />
          </div>

          <div>
            <Label>Phone</Label>
            <div className="flex gap-2">
              <Input
                name="phoneCountryCode"
                value={formData.phoneCountryCode}
                onChange={handleChange}
                placeholder="+94"
                className="w-24"
              />
              <Input
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
                placeholder="Phone Number"
                className="flex-1"
              />
            </div>
          </div>

          <div className="flex gap-6">
          <label className="flex items-center gap-2 text-sm">
            <Checkbox
              id="emailVerified"
              checked={formData.emailVerified}
              onCheckedChange={(checked) =>
                setFormData((prev) => ({
                  ...prev,
                  emailVerified: Boolean(checked),
                }))
              }
            />
            <span>Email Verified</span>
          </label>

          <label className="flex items-center gap-2 text-sm">
            <Checkbox
              id="phoneVerified"
              checked={formData.phoneVerified}
              onCheckedChange={(checked) =>
                setFormData((prev) => ({
                  ...prev,
                  phoneVerified: Boolean(checked),
                }))
              }
            />
            <span>Phone Verified</span>
          </label>
        </div>

        {/* User Status Button */}
        <div className="pt-4">
          <Label>User Status</Label>
          <div className="flex gap-2 mt-2">
            <Button
              type="button"
              variant={formData.status === "Active" ? "default" : "outline"}
              className={`text-sm px-4 py-1 cursor-pointer ${
                formData.status === "Active"
                  ? "bg-green-500 hover:bg-green-600 text-white"
                  : "bg-gray-100 hover:bg-gray-200 text-gray-700"
              }`}
              onClick={() =>
                setFormData((prev) => ({
                  ...prev,
                  status: prev.status === "Active" ? "Inactive" : "Active",
                }))
              }
            >
              {formData.status === "Active" ? "Active" : "Inactive"}
            </Button>
          </div>
        </div>

          <div className="flex justify-between text-xs text-muted-foreground bg-gray-50 p-2 rounded-md">
            <span>Created: {formData.createdAt}</span>
            <span>Updated: {formData.updatedAt}</span>
          </div>

          <div className="flex gap-2 pt-4">
            <Button type="submit" className="flex-1 cursor-pointer" disabled={isUploading}>
              Save Changes
            </Button>
            <Button
              type="button"
              className="cursor-pointer"
              variant="outline"
              onClick={() => handleOpenChange(false)}
              disabled={isUploading}
            >
              Cancel
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
