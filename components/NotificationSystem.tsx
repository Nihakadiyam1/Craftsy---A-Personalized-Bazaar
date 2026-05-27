"use client"

import { useState, useEffect } from "react"
import { Bell, X, Check, MessageCircle, Package, Star, Clock, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useAuth } from "@/contexts/AuthContext"

interface Notification {
  id: string
  type: "message" | "order" | "system"
  title: string
  message: string
  sender?: {
    name: string
    avatar?: string
    speciality?: string
    rating?: number
  }
  productId?: string
  orderId?: string
  timestamp: Date
  isRead: boolean
}

// Mock notifications data
const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "message",
    title: "New Message",
    message: "Hi! I'd love to customize the embroidery pattern on the kurta. Can we discuss the design details?",
    sender: {
      name: "Riya Sharma",
      avatar: "/placeholder.svg?height=40&width=40&text=RS",
      speciality: "Embroidery Specialist",
      rating: 4.8,
    },
    productId: "kurta-001",
    timestamp: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
    isRead: false,
  },
  {
    id: "2",
    type: "message",
    title: "New Message",
    message: "Your custom jewelry order is ready for review. Please check the design mockup I've prepared.",
    sender: {
      name: "Arjun Patel",
      avatar: "/placeholder.svg?height=40&width=40&text=AP",
      speciality: "Jewelry Artisan",
      rating: 4.9,
    },
    productId: "jewelry-002",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    isRead: false,
  },
  {
    id: "3",
    type: "order",
    title: "Order Update",
    message: "Your custom saree order #CR-2024-001 has been shipped and is on its way!",
    orderId: "CR-2024-001",
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
    isRead: true,
  },
  {
    id: "4",
    type: "system",
    title: "Welcome to Craftsy!",
    message: "Discover amazing artisans and start your custom craft journey today.",
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
    isRead: true,
  },
]

// Toast notification component
function ToastNotification({ notification, onClose }: { notification: Notification; onClose: () => void }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose()
    }, 5000)

    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <div className="fixed top-20 right-4 z-50 animate-slideInRight">
      <div className="bg-white border border-sky-200 rounded-2xl shadow-2xl p-4 max-w-sm">
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0">
            {notification.sender ? (
              <Avatar className="w-10 h-10">
                <AvatarImage src={notification.sender.avatar || "/placeholder.svg"} alt={notification.sender.name} />
                <AvatarFallback className="bg-gradient-to-br from-sky-400 to-blue-500 text-white text-sm">
                  {notification.sender.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
            ) : (
              <div className="w-10 h-10 bg-gradient-to-br from-sky-400 to-blue-500 rounded-full flex items-center justify-center">
                <Bell className="w-5 h-5 text-white" />
              </div>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-blue-900">{notification.title}</p>
              <button onClick={onClose} className="text-blue-400 hover:text-blue-600 transition-colors duration-200">
                <X className="w-4 h-4" />
              </button>
            </div>
            {notification.sender && <p className="text-xs text-sky-600 font-medium">{notification.sender.name}</p>}
            <p className="text-sm text-blue-700 mt-1 line-clamp-2">{notification.message}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

// Notification item component
function NotificationItem({
  notification,
  onMarkAsRead,
  onDelete,
  onView,
}: {
  notification: Notification
  onMarkAsRead: (id: string) => void
  onDelete: (id: string) => void
  onView: (id: string) => void
}) {
  const formatTimestamp = (date: Date) => {
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const minutes = Math.floor(diff / (1000 * 60))
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))

    if (minutes < 60) return `${minutes}m ago`
    if (hours < 24) return `${hours}h ago`
    return `${days}d ago`
  }

  const getIcon = () => {
    switch (notification.type) {
      case "message":
        return <MessageCircle className="w-4 h-4 text-sky-500" />
      case "order":
        return <Package className="w-4 h-4 text-blue-500" />
      default:
        return <Bell className="w-4 h-4 text-indigo-500" />
    }
  }

  return (
    <div
      className={`p-4 border-l-4 transition-all duration-200 hover:bg-sky-50/50 ${
        notification.isRead
          ? "border-l-gray-200 bg-white"
          : "border-l-sky-500 bg-gradient-to-r from-sky-50/30 to-blue-50/30"
      }`}
    >
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0 mt-1">
          {notification.sender ? (
            <Avatar className="w-8 h-8">
              <AvatarImage src={notification.sender.avatar || "/placeholder.svg"} alt={notification.sender.name} />
              <AvatarFallback className="bg-gradient-to-br from-sky-400 to-blue-500 text-white text-xs">
                {notification.sender.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
          ) : (
            <div className="w-8 h-8 bg-gradient-to-br from-sky-400 to-blue-500 rounded-full flex items-center justify-center">
              {getIcon()}
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center space-x-2">
              <h4 className="text-sm font-semibold text-blue-900">{notification.title}</h4>
              {!notification.isRead && <div className="w-2 h-2 bg-sky-500 rounded-full"></div>}
            </div>
            <div className="flex items-center space-x-1 text-xs text-blue-500">
              <Clock className="w-3 h-3" />
              <span>{formatTimestamp(notification.timestamp)}</span>
            </div>
          </div>

          {notification.sender && (
            <div className="flex items-center space-x-2 mb-2">
              <p className="text-xs font-medium text-sky-600">{notification.sender.name}</p>
              {notification.sender.rating && (
                <div className="flex items-center space-x-1">
                  <Star className="w-3 h-3 text-yellow-400 fill-current" />
                  <span className="text-xs text-blue-600">{notification.sender.rating}</span>
                </div>
              )}
            </div>
          )}

          <p className="text-sm text-blue-700 mb-3 line-clamp-2">{notification.message}</p>

          {(notification.productId || notification.orderId) && (
            <div className="mb-3">
              <Badge variant="outline" className="text-xs border-sky-300 text-sky-700">
                {notification.productId ? `Product: ${notification.productId}` : `Order: ${notification.orderId}`}
              </Badge>
            </div>
          )}

          <div className="flex items-center space-x-2">
            <Button
              size="sm"
              onClick={() => onView(notification.id)}
              className="h-7 px-3 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white text-xs"
            >
              {notification.type === "message" ? "View Message" : "View Details"}
            </Button>
            {!notification.isRead && (
              <Button
                size="sm"
                variant="outline"
                onClick={() => onMarkAsRead(notification.id)}
                className="h-7 px-3 border-sky-300 text-sky-700 hover:bg-sky-50 text-xs"
              >
                <Check className="w-3 h-3 mr-1" />
                Mark Read
              </Button>
            )}
            <Button
              size="sm"
              variant="ghost"
              onClick={() => onDelete(notification.id)}
              className="h-7 px-2 text-red-500 hover:text-red-700 hover:bg-red-50"
            >
              <Trash2 className="w-3 h-3" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function NotificationSystem() {
  const { isAuthenticated } = useAuth()
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications)
  const [showToast, setShowToast] = useState<Notification | null>(null)
  const [isOpen, setIsOpen] = useState(false)
  const unreadCount = notifications.filter((n) => !n.isRead).length

  // Simulate real-time notifications
  useEffect(() => {
    const interval = setInterval(() => {
      // Randomly add new notifications (10% chance every 30 seconds)
      if (Math.random() < 0.1) {
        const newNotification: Notification = {
          id: Date.now().toString(),
          type: "message",
          title: "New Message",
          message: "I have some questions about the custom design. When would be a good time to discuss?",
          sender: {
            name: "Priya Mehta",
            avatar: "/placeholder.svg?height=40&width=40&text=PM",
            speciality: "Textile Designer",
            rating: 4.7,
          },
          productId: "design-003",
          timestamp: new Date(),
          isRead: false,
        }

        setNotifications((prev) => [newNotification, ...prev])
        setShowToast(newNotification)
      }
    }, 30000) // Check every 30 seconds

    return () => clearInterval(interval)
  }, [])

  // Don't show notifications if user is not authenticated
  if (!isAuthenticated) {
    return null
  }

  const handleMarkAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)))
  }

  const handleMarkAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })))
  }

  const handleDelete = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  const handleClearAll = () => {
    setNotifications([])
  }

  const handleView = (id: string) => {
    const notification = notifications.find((n) => n.id === id)
    if (notification) {
      handleMarkAsRead(id)
      // Navigate to appropriate page based on notification type
      if (notification.type === "message") {
        console.log(`Navigate to message for product: ${notification.productId}`)
      } else if (notification.type === "order") {
        console.log(`Navigate to order: ${notification.orderId}`)
      }
    }
    setIsOpen(false)
  }

  const NotificationContent = () => (
    <div className="w-full">
      <div className="flex items-center justify-between p-4 border-b border-sky-200">
        <h3 className="text-lg font-semibold text-blue-900">Notifications</h3>
        {unreadCount > 0 && (
          <Badge className="bg-gradient-to-r from-sky-500 to-blue-600 text-white">{unreadCount} new</Badge>
        )}
      </div>

      {notifications.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 px-4">
          <div className="w-16 h-16 bg-gradient-to-br from-sky-100 to-blue-100 rounded-full flex items-center justify-center mb-4">
            <Bell className="w-8 h-8 text-sky-500" />
          </div>
          <h4 className="text-lg font-semibold text-blue-900 mb-2">No notifications yet</h4>
          <p className="text-sm text-blue-600 text-center">You'll see messages from artisans and order updates here</p>
        </div>
      ) : (
        <>
          {unreadCount > 0 && (
            <div className="p-4 border-b border-sky-200 bg-sky-50/50">
              <div className="flex items-center justify-between">
                <p className="text-sm text-blue-700">
                  You have {unreadCount} unread notification{unreadCount > 1 ? "s" : ""}
                </p>
                <div className="flex space-x-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={handleMarkAllAsRead}
                    className="h-7 px-3 border-sky-300 text-sky-700 hover:bg-sky-100 text-xs bg-transparent"
                  >
                    Mark All Read
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={handleClearAll}
                    className="h-7 px-3 text-red-600 hover:text-red-700 hover:bg-red-50 text-xs"
                  >
                    Clear All
                  </Button>
                </div>
              </div>
            </div>
          )}

          <ScrollArea className="max-h-96">
            <div className="divide-y divide-sky-100">
              {notifications.map((notification) => (
                <NotificationItem
                  key={notification.id}
                  notification={notification}
                  onMarkAsRead={handleMarkAsRead}
                  onDelete={handleDelete}
                  onView={handleView}
                />
              ))}
            </div>
          </ScrollArea>
        </>
      )}
    </div>
  )

  return (
    <>
      {/* Desktop Popover */}
      <div className="hidden md:block">
        <Popover open={isOpen} onOpenChange={setIsOpen}>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="sm" className="relative">
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-gradient-to-r from-sky-500 to-blue-600 text-white text-xs">
                  {unreadCount > 9 ? "9+" : unreadCount}
                </Badge>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-96 p-0 border-sky-200" align="end">
            <NotificationContent />
          </PopoverContent>
        </Popover>
      </div>

      {/* Mobile Sheet */}
      <div className="md:hidden">
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="sm" className="relative">
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-gradient-to-r from-sky-500 to-blue-600 text-white text-xs">
                  {unreadCount > 9 ? "9+" : unreadCount}
                </Badge>
              )}
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-full p-0">
            <NotificationContent />
          </SheetContent>
        </Sheet>
      </div>

      {/* Toast Notification */}
      {showToast && <ToastNotification notification={showToast} onClose={() => setShowToast(null)} />}
    </>
  )
}
