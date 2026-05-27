"use client"

import { useState, useMemo } from "react"
import { useAuth } from "@/contexts/AuthContext"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Search,
  Filter,
  Users,
  UserCheck,
  Palette,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Star,
  Award,
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
} from "lucide-react"

export default function AdminUsersPage() {
  const { user } = useAuth()
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("all")
  const [filterCategory, setFilterCategory] = useState("all")
  const [filterStatus, setFilterStatus] = useState("all")

  // Mock users data (in real app, this would come from an API)
  const mockUsers = [
    {
      id: "cust_001",
      name: "Priya Sharma",
      email: "priya@example.com",
      phone: "+91-9876543210",
      userType: "customer",
      avatar: "/placeholder.svg?height=40&width=40&text=PS",
      location: "Mumbai, Maharashtra",
      joinedDate: "2024-01-15",
      isVerified: true,
      lastActive: "2024-03-15",
    },
    {
      id: "art_001",
      name: "Arjun Patel",
      email: "arjun@example.com",
      phone: "+91-9876543220",
      userType: "artisan",
      avatar: "/placeholder.svg?height=40&width=40&text=AP",
      location: "Jaipur, Rajasthan",
      category: "Jewelry",
      speciality: "Traditional Kundan and Meenakari Jewelry",
      rating: 4.8,
      joinedDate: "2023-08-20",
      completedOrders: 245,
      isVerified: true,
      lastActive: "2024-03-14",
    },
    // Add more mock users as needed
  ]

  const filteredUsers = useMemo(() => {
    return mockUsers.filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.location.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesType = filterType === "all" || user.userType === filterType

      const matchesCategory =
        filterCategory === "all" || (user.userType === "artisan" && user.category === filterCategory)

      const matchesStatus = filterStatus === "all" || (filterStatus === "verified" ? user.isVerified : !user.isVerified)

      return matchesSearch && matchesType && matchesCategory && matchesStatus
    })
  }, [searchTerm, filterType, filterCategory, filterStatus])

  const stats = useMemo(() => {
    const total = mockUsers.length
    const customers = mockUsers.filter((u) => u.userType === "customer").length
    const artisans = mockUsers.filter((u) => u.userType === "artisan").length
    const verified = mockUsers.filter((u) => u.isVerified).length

    return { total, customers, artisans, verified }
  }, [])

  if (!user || user.userType !== "artisan") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-100 flex items-center justify-center">
        <Card className="w-96">
          <CardContent className="p-6 text-center">
            <p className="text-blue-600">Access denied. Admin privileges required.</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-blue-900 mb-2">User Management</h1>
          <p className="text-blue-600">Manage customers and artisans on the platform</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="border-sky-200 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <p className="text-2xl font-bold text-blue-900">{stats.total}</p>
              <p className="text-sm text-blue-600">Total Users</p>
            </CardContent>
          </Card>

          <Card className="border-sky-200 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <UserCheck className="w-6 h-6 text-green-600" />
              </div>
              <p className="text-2xl font-bold text-blue-900">{stats.customers}</p>
              <p className="text-sm text-blue-600">Customers</p>
            </CardContent>
          </Card>

          <Card className="border-sky-200 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Palette className="w-6 h-6 text-purple-600" />
              </div>
              <p className="text-2xl font-bold text-blue-900">{stats.artisans}</p>
              <p className="text-sm text-blue-600">Artisans</p>
            </CardContent>
          </Card>

          <Card className="border-sky-200 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Award className="w-6 h-6 text-yellow-600" />
              </div>
              <p className="text-2xl font-bold text-blue-900">{stats.verified}</p>
              <p className="text-sm text-blue-600">Verified</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="border-sky-200 bg-white/80 backdrop-blur-sm mb-6">
          <CardHeader>
            <CardTitle className="text-blue-900 flex items-center">
              <Filter className="w-5 h-5 mr-2" />
              Filters & Search
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-400 w-4 h-4" />
                <Input
                  placeholder="Search users..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 border-sky-200 focus:border-blue-400"
                />
              </div>

              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger className="border-sky-200 focus:border-blue-400">
                  <SelectValue placeholder="User Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="customer">Customers</SelectItem>
                  <SelectItem value="artisan">Artisans</SelectItem>
                </SelectContent>
              </Select>

              <Select value={filterCategory} onValueChange={setFilterCategory}>
                <SelectTrigger className="border-sky-200 focus:border-blue-400">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="Jewelry">Jewelry</SelectItem>
                  <SelectItem value="Textiles">Textiles</SelectItem>
                  <SelectItem value="Pottery">Pottery</SelectItem>
                  <SelectItem value="Woodwork">Woodwork</SelectItem>
                  <SelectItem value="Metalwork">Metalwork</SelectItem>
                </SelectContent>
              </Select>

              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="border-sky-200 focus:border-blue-400">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="verified">Verified</SelectItem>
                  <SelectItem value="unverified">Unverified</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Users Table */}
        <Card className="border-sky-200 bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-blue-900">
              Users ({filteredUsers.length} of {mockUsers.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Joined</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUsers.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>
                        <div className="flex items-center space-x-3">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                            <AvatarFallback className="bg-gradient-to-br from-sky-400 to-blue-500 text-white">
                              {user.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium text-blue-900">{user.name}</p>
                            {user.userType === "artisan" && user.category && (
                              <Badge variant="outline" className="text-xs">
                                {user.category}
                              </Badge>
                            )}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={
                            user.userType === "artisan" ? "bg-purple-100 text-purple-800" : "bg-blue-100 text-blue-800"
                          }
                        >
                          {user.userType}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex items-center text-sm text-blue-600">
                            <Mail className="w-3 h-3 mr-1" />
                            {user.email}
                          </div>
                          <div className="flex items-center text-sm text-blue-600">
                            <Phone className="w-3 h-3 mr-1" />
                            {user.phone}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center text-sm text-blue-600">
                          <MapPin className="w-3 h-3 mr-1" />
                          {user.location}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          {user.isVerified ? (
                            <Badge className="bg-green-100 text-green-800">
                              <CheckCircle className="w-3 h-3 mr-1" />
                              Verified
                            </Badge>
                          ) : (
                            <Badge className="bg-red-100 text-red-800">
                              <XCircle className="w-3 h-3 mr-1" />
                              Unverified
                            </Badge>
                          )}
                          {user.userType === "artisan" && user.rating && (
                            <div className="flex items-center text-xs text-blue-600">
                              <Star className="w-3 h-3 mr-1 text-yellow-500 fill-current" />
                              {user.rating}
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center text-sm text-blue-600">
                          <Calendar className="w-3 h-3 mr-1" />
                          {new Date(user.joinedDate).toLocaleDateString()}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-sky-300 text-blue-700 hover:bg-sky-50 bg-transparent"
                          >
                            <Eye className="w-3 h-3" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-sky-300 text-blue-700 hover:bg-sky-50 bg-transparent"
                          >
                            <Edit className="w-3 h-3" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-red-300 text-red-700 hover:bg-red-50 bg-transparent"
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
