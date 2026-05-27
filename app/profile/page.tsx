"use client"

import type React from "react"

import { useState, useRef } from "react"
import { useAuth } from "@/contexts/AuthContext"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Star,
  Award,
  Upload,
  Camera,
  Save,
  Loader2,
  CheckCircle,
  AlertCircle,
  Facebook,
  Chrome,
  Link,
  Unlink,
  Plus,
  X,
} from "lucide-react"

export default function ProfilePage() {
  const { user, updateProfile, uploadProfilePhoto, linkOAuthAccount, unlinkOAuthAccount, isLoading } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [isSaving, setSaving] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)
  const [newSkill, setNewSkill] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    location: user?.location || "",
    bio: user?.bio || "",
    speciality: user?.speciality || "",
    category: user?.category || "",
    experience: user?.experience || "",
    languages: user?.languages || [],
    skills: user?.skills || [],
  })

  const handleInputChange = (field: string, value: string | string[]) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSave = async () => {
    setSaving(true)
    setMessage(null)

    try {
      const result = await updateProfile(formData)

      if (result.success) {
        setMessage({ type: "success", text: "Profile updated successfully!" })
        setIsEditing(false)
      } else {
        setMessage({ type: "error", text: result.error || "Failed to update profile" })
      }
    } catch (error) {
      setMessage({ type: "error", text: "An error occurred while updating profile" })
    } finally {
      setSaving(false)
    }
  }

  const handlePhotoUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setIsUploading(true)
    setMessage(null)

    try {
      const result = await uploadProfilePhoto(file)

      if (result.success) {
        setMessage({ type: "success", text: "Profile photo updated successfully!" })
      } else {
        setMessage({ type: "error", text: result.error || "Failed to upload photo" })
      }
    } catch (error) {
      setMessage({ type: "error", text: "An error occurred while uploading photo" })
    } finally {
      setIsUploading(false)
    }
  }

  const handleOAuthLink = async (provider: "google" | "facebook") => {
    try {
      const result = await linkOAuthAccount(provider)
      if (result.success) {
        setMessage({ type: "success", text: `${provider} account linked successfully!` })
      } else {
        setMessage({ type: "error", text: result.error || `Failed to link ${provider} account` })
      }
    } catch (error) {
      setMessage({ type: "error", text: `Failed to link ${provider} account` })
    }
  }

  const handleOAuthUnlink = async (provider: "google" | "facebook") => {
    try {
      const result = await unlinkOAuthAccount(provider)
      if (result.success) {
        setMessage({ type: "success", text: `${provider} account unlinked successfully!` })
      } else {
        setMessage({ type: "error", text: result.error || `Failed to unlink ${provider} account` })
      }
    } catch {
      setMessage({ type: "error", text: `Failed to unlink ${provider} account` })
    }
  }

  const addSkill = () => {
    if (newSkill.trim() && !formData.skills.includes(newSkill.trim())) {
      handleInputChange("skills", [...formData.skills, newSkill.trim()])
      setNewSkill("")
    }
  }

  const removeSkill = (skillToRemove: string) => {
    handleInputChange(
      "skills",
      formData.skills.filter((skill) => skill !== skillToRemove),
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-100 flex items-center justify-center">
        <Card className="w-96">
          <CardContent className="p-6 text-center">
            <p className="text-blue-600">Please sign in to view your profile.</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-blue-900 mb-2">My Profile</h1>
          <p className="text-blue-600">Manage your account information and preferences</p>
        </div>

        {/* Message Alert */}
        {message && (
          <Alert
            className={`mb-6 ${message.type === "success" ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50"}`}
          >
            <div className="flex items-center">
              {message.type === "success" ? (
                <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
              ) : (
                <AlertCircle className="w-4 h-4 text-red-600 mr-2" />
              )}
              <AlertDescription className={message.type === "success" ? "text-green-800" : "text-red-800"}>
                {message.text}
              </AlertDescription>
            </div>
          </Alert>
        )}

        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-sky-50 border border-sky-200">
            <TabsTrigger value="profile" className="data-[state=active]:bg-white data-[state=active]:text-blue-900">
              Profile Info
            </TabsTrigger>
            <TabsTrigger value="account" className="data-[state=active]:bg-white data-[state=active]:text-blue-900">
              Account Settings
            </TabsTrigger>
            <TabsTrigger value="security" className="data-[state=active]:bg-white data-[state=active]:text-blue-900">
              Security
            </TabsTrigger>
          </TabsList>

          {/* Profile Info Tab */}
          <TabsContent value="profile">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Profile Photo Card */}
              <Card className="border-sky-200 bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-blue-900 flex items-center">
                    <Camera className="w-5 h-5 mr-2" />
                    Profile Photo
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center space-y-4">
                  <Avatar className="h-32 w-32 mx-auto">
                    <AvatarImage src={user.avatar || "/images/avatars/default-avatar.jpg"} alt={user.name} />
                    <AvatarFallback className="bg-gradient-to-br from-sky-400 to-blue-500 text-white text-2xl">
                      {user.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>

                  <div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                    <Button
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isUploading}
                      className="bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      {isUploading ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Uploading...
                        </>
                      ) : (
                        <>
                          <Upload className="w-4 h-4 mr-2" />
                          Upload Photo
                        </>
                      )}
                    </Button>
                  </div>

                  <p className="text-xs text-blue-600">Max file size: 5MB</p>
                </CardContent>
              </Card>

              {/* Profile Details */}
              <div className="lg:col-span-2 space-y-6">
                <Card className="border-sky-200 bg-white/80 backdrop-blur-sm">
                  <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle className="text-blue-900 flex items-center">
                      <User className="w-5 h-5 mr-2" />
                      Personal Information
                    </CardTitle>
                    <Button
                      onClick={() => setIsEditing(!isEditing)}
                      variant="outline"
                      className="border-sky-300 text-blue-700 hover:bg-sky-50"
                    >
                      {isEditing ? "Cancel" : "Edit"}
                    </Button>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name" className="text-blue-900">
                          Full Name
                        </Label>
                        {isEditing ? (
                          <Input
                            id="name"
                            value={formData.name}
                            onChange={(e) => handleInputChange("name", e.target.value)}
                            className="border-sky-200 focus:border-blue-400"
                          />
                        ) : (
                          <p className="mt-1 text-blue-800 font-medium">{user.name}</p>
                        )}
                      </div>

                      <div>
                        <Label htmlFor="email" className="text-blue-900">
                          Email
                        </Label>
                        {isEditing ? (
                          <Input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => handleInputChange("email", e.target.value)}
                            className="border-sky-200 focus:border-blue-400"
                          />
                        ) : (
                          <p className="mt-1 text-blue-800 font-medium flex items-center">
                            <Mail className="w-4 h-4 mr-2 text-blue-500" />
                            {user.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <Label htmlFor="phone" className="text-blue-900">
                          Phone
                        </Label>
                        {isEditing ? (
                          <Input
                            id="phone"
                            value={formData.phone}
                            onChange={(e) => handleInputChange("phone", e.target.value)}
                            className="border-sky-200 focus:border-blue-400"
                          />
                        ) : (
                          <p className="mt-1 text-blue-800 font-medium flex items-center">
                            <Phone className="w-4 h-4 mr-2 text-blue-500" />
                            {user.phone || "Not provided"}
                          </p>
                        )}
                      </div>

                      <div>
                        <Label htmlFor="location" className="text-blue-900">
                          Location
                        </Label>
                        {isEditing ? (
                          <Input
                            id="location"
                            value={formData.location}
                            onChange={(e) => handleInputChange("location", e.target.value)}
                            className="border-sky-200 focus:border-blue-400"
                          />
                        ) : (
                          <p className="mt-1 text-blue-800 font-medium flex items-center">
                            <MapPin className="w-4 h-4 mr-2 text-blue-500" />
                            {user.location}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="bio" className="text-blue-900">
                        Bio
                      </Label>
                      {isEditing ? (
                        <Textarea
                          id="bio"
                          value={formData.bio}
                          onChange={(e) => handleInputChange("bio", e.target.value)}
                          className="border-sky-200 focus:border-blue-400"
                          rows={3}
                        />
                      ) : (
                        <p className="mt-1 text-blue-800">{user.bio || "No bio provided"}</p>
                      )}
                    </div>

                    {/* Artisan-specific fields */}
                    {user.userType === "artisan" && (
                      <>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="category" className="text-blue-900">
                              Category
                            </Label>
                            {isEditing ? (
                              <Select
                                value={formData.category}
                                onValueChange={(value) => handleInputChange("category", value)}
                              >
                                <SelectTrigger className="border-sky-200 focus:border-blue-400">
                                  <SelectValue placeholder="Select category" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="Jewelry">Jewelry</SelectItem>
                                  <SelectItem value="Textiles">Textiles</SelectItem>
                                  <SelectItem value="Pottery">Pottery</SelectItem>
                                  <SelectItem value="Woodwork">Woodwork</SelectItem>
                                  <SelectItem value="Metalwork">Metalwork</SelectItem>
                                  <SelectItem value="Leather Work">Leather Work</SelectItem>
                                  <SelectItem value="Painting">Painting</SelectItem>
                                  <SelectItem value="Stone Work">Stone Work</SelectItem>
                                </SelectContent>
                              </Select>
                            ) : (
                              <p className="mt-1 text-blue-800 font-medium">{user.category}</p>
                            )}
                          </div>

                          <div>
                            <Label htmlFor="experience" className="text-blue-900">
                              Experience
                            </Label>
                            {isEditing ? (
                              <Input
                                id="experience"
                                value={formData.experience}
                                onChange={(e) => handleInputChange("experience", e.target.value)}
                                className="border-sky-200 focus:border-blue-400"
                                placeholder="e.g., 5 years"
                              />
                            ) : (
                              <p className="mt-1 text-blue-800 font-medium">{user.experience}</p>
                            )}
                          </div>
                        </div>

                        <div>
                          <Label htmlFor="speciality" className="text-blue-900">
                            Speciality
                          </Label>
                          {isEditing ? (
                            <Input
                              id="speciality"
                              value={formData.speciality}
                              onChange={(e) => handleInputChange("speciality", e.target.value)}
                              className="border-sky-200 focus:border-blue-400"
                            />
                          ) : (
                            <p className="mt-1 text-blue-800 font-medium">{user.speciality}</p>
                          )}
                        </div>

                        {/* Skills */}
                        <div>
                          <Label className="text-blue-900">Skills</Label>
                          {isEditing ? (
                            <div className="space-y-2">
                              <div className="flex gap-2">
                                <Input
                                  value={newSkill}
                                  onChange={(e) => setNewSkill(e.target.value)}
                                  placeholder="Add a skill"
                                  className="border-sky-200 focus:border-blue-400"
                                  onKeyPress={(e) => e.key === "Enter" && addSkill()}
                                />
                                <Button onClick={addSkill} size="sm" className="bg-blue-600 hover:bg-blue-700">
                                  <Plus className="w-4 h-4" />
                                </Button>
                              </div>
                              <div className="flex flex-wrap gap-2">
                                {formData.skills.map((skill) => (
                                  <Badge
                                    key={skill}
                                    className="bg-blue-100 text-blue-800 hover:bg-blue-200 cursor-pointer"
                                    onClick={() => removeSkill(skill)}
                                  >
                                    {skill}
                                    <X className="w-3 h-3 ml-1" />
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          ) : (
                            <div className="flex flex-wrap gap-2 mt-1">
                              {user.skills?.map((skill) => (
                                <Badge key={skill} className="bg-blue-100 text-blue-800">
                                  {skill}
                                </Badge>
                              ))}
                            </div>
                          )}
                        </div>
                      </>
                    )}

                    {isEditing && (
                      <div className="flex gap-2 pt-4">
                        <Button
                          onClick={handleSave}
                          disabled={isSaving}
                          className="bg-blue-600 hover:bg-blue-700 text-white"
                        >
                          {isSaving ? (
                            <>
                              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                              Saving...
                            </>
                          ) : (
                            <>
                              <Save className="w-4 h-4 mr-2" />
                              Save Changes
                            </>
                          )}
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Stats for Artisans */}
                {user.userType === "artisan" && (
                  <Card className="border-sky-200 bg-white/80 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="text-blue-900 flex items-center">
                        <Award className="w-5 h-5 mr-2" />
                        Performance Stats
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="text-center">
                          <div className="flex items-center justify-center mb-2">
                            <Star className="w-5 h-5 text-yellow-500 fill-current" />
                          </div>
                          <p className="text-2xl font-bold text-blue-900">{user.rating}</p>
                          <p className="text-sm text-blue-600">Rating</p>
                        </div>
                        <div className="text-center">
                          <div className="flex items-center justify-center mb-2">
                            <Award className="w-5 h-5 text-green-500" />
                          </div>
                          <p className="text-2xl font-bold text-blue-900">{user.completedOrders}</p>
                          <p className="text-sm text-blue-600">Orders</p>
                        </div>
                        <div className="text-center">
                          <div className="flex items-center justify-center mb-2">
                            <Calendar className="w-5 h-5 text-blue-500" />
                          </div>
                          <p className="text-2xl font-bold text-blue-900">{user.experience}</p>
                          <p className="text-sm text-blue-600">Experience</p>
                        </div>
                        <div className="text-center">
                          <div className="flex items-center justify-center mb-2">
                            <CheckCircle className="w-5 h-5 text-purple-500" />
                          </div>
                          <p className="text-2xl font-bold text-blue-900">{user.isVerified ? "Yes" : "No"}</p>
                          <p className="text-sm text-blue-600">Verified</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </TabsContent>

          {/* Account Settings Tab */}
          <TabsContent value="account">
            <Card className="border-sky-200 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-blue-900">Account Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-blue-900 mb-4">Account Type</h3>
                  <Badge
                    className={
                      user.userType === "artisan" ? "bg-purple-100 text-purple-800" : "bg-blue-100 text-blue-800"
                    }
                  >
                    {user.userType === "artisan" ? "Artisan Account" : "Customer Account"}
                  </Badge>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-blue-900 mb-4">Languages</h3>
                  <div className="flex flex-wrap gap-2">
                    {user.languages?.map((language) => (
                      <Badge key={language} variant="outline" className="border-sky-300 text-blue-700">
                        {language}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-blue-900 mb-4">Member Since</h3>
                  <p className="text-blue-800 flex items-center">
                    <Calendar className="w-4 h-4 mr-2 text-blue-500" />
                    {new Date(user.joinedDate).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Security Tab */}
          <TabsContent value="security">
            <Card className="border-sky-200 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-blue-900">Security & Connected Accounts</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-blue-900 mb-4">Connected Accounts</h3>
                  <div className="space-y-3">
                    {/* Google Account */}
                    <div className="flex items-center justify-between p-4 border border-sky-200 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Chrome className="w-5 h-5 text-red-500" />
                        <div>
                          <p className="font-medium text-blue-900">Google</p>
                          <p className="text-sm text-blue-600">
                            {user.oauthProviders?.includes("google") ? "Connected" : "Not connected"}
                          </p>
                        </div>
                      </div>
                      <Button
                        onClick={() =>
                          user.oauthProviders?.includes("google")
                            ? handleOAuthUnlink("google")
                            : handleOAuthLink("google")
                        }
                        variant="outline"
                        size="sm"
                        className="border-sky-300 text-blue-700 hover:bg-sky-50"
                        disabled={isLoading}
                      >
                        {user.oauthProviders?.includes("google") ? (
                          <>
                            <Unlink className="w-4 h-4 mr-2" />
                            Disconnect
                          </>
                        ) : (
                          <>
                            <Link className="w-4 h-4 mr-2" />
                            Connect
                          </>
                        )}
                      </Button>
                    </div>

                    {/* Facebook Account */}
                    <div className="flex items-center justify-between p-4 border border-sky-200 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Facebook className="w-5 h-5 text-blue-600" />
                        <div>
                          <p className="font-medium text-blue-900">Facebook</p>
                          <p className="text-sm text-blue-600">
                            {user.oauthProviders?.includes("facebook") ? "Connected" : "Not connected"}
                          </p>
                        </div>
                      </div>
                      <Button
                        onClick={() =>
                          user.oauthProviders?.includes("facebook")
                            ? handleOAuthUnlink("facebook")
                            : handleOAuthLink("facebook")
                        }
                        variant="outline"
                        size="sm"
                        className="border-sky-300 text-blue-700 hover:bg-sky-50"
                        disabled={isLoading}
                      >
                        {user.oauthProviders?.includes("facebook") ? (
                          <>
                            <Unlink className="w-4 h-4 mr-2" />
                            Disconnect
                          </>
                        ) : (
                          <>
                            <Link className="w-4 h-4 mr-2" />
                            Connect
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-blue-900 mb-4">Account Status</h3>
                  <div className="flex items-center space-x-2">
                    {user.isVerified ? (
                      <>
                        <CheckCircle className="w-5 h-5 text-green-500" />
                        <span className="text-green-700 font-medium">Verified Account</span>
                      </>
                    ) : (
                      <>
                        <AlertCircle className="w-5 h-5 text-amber-500" />
                        <span className="text-amber-700 font-medium">Unverified Account</span>
                      </>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
