"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import {
  MessageCircle,
  Send,
  Paperclip,
  ImageIcon,
  Smile,
  Phone,
  Video,
  MoreVertical,
  X,
  Check,
  CheckCheck,
  Clock,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Textarea } from "@/components/ui/textarea"

interface Message {
  id: string
  senderId: string
  senderType: "customer" | "artisan"
  content: string
  timestamp: Date
  status: "sending" | "sent" | "delivered" | "read"
  type: "text" | "image" | "file"
  attachments?: {
    url: string
    name: string
    type: string
  }[]
}

interface Artisan {
  name: string
  avatar: string
  location: string
  speciality: string
  rating: number
  isOnline: boolean
  lastSeen?: string
}

interface ChatInterfaceProps {
  artisan: Artisan
  productId: number
}

export default function ChatInterface({ artisan, productId }: ChatInterfaceProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [message, setMessage] = useState("")
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      senderId: "artisan",
      senderType: "artisan",
      content:
        "Hello! Thank you for your interest in my custom embroidered kurta. I'd be happy to help you customize it according to your preferences. What specific design or colors did you have in mind?",
      timestamp: new Date(Date.now() - 1000 * 60 * 30),
      status: "read",
      type: "text",
    },
    {
      id: "2",
      senderId: "customer",
      senderType: "customer",
      content:
        "Hi! I love the traditional motifs. Can you show me some color variations? I'm looking for something suitable for a wedding function.",
      timestamp: new Date(Date.now() - 1000 * 60 * 25),
      status: "read",
      type: "text",
    },
    {
      id: "3",
      senderId: "artisan",
      senderType: "artisan",
      content:
        "For wedding functions, I recommend rich colors like deep maroon, royal blue, or emerald green. I can also add gold thread work for that festive look. Let me share some samples with you.",
      timestamp: new Date(Date.now() - 1000 * 60 * 20),
      status: "read",
      type: "text",
    },
  ])
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const sendMessage = () => {
    if (!message.trim()) return

    const newMessage: Message = {
      id: Date.now().toString(),
      senderId: "customer",
      senderType: "customer",
      content: message,
      timestamp: new Date(),
      status: "sending",
      type: "text",
    }

    setMessages((prev) => [...prev, newMessage])
    setMessage("")

    // Simulate message status updates
    setTimeout(() => {
      setMessages((prev) => prev.map((msg) => (msg.id === newMessage.id ? { ...msg, status: "sent" } : msg)))
    }, 500)

    setTimeout(() => {
      setMessages((prev) => prev.map((msg) => (msg.id === newMessage.id ? { ...msg, status: "delivered" } : msg)))
    }, 1000)

    // Simulate artisan typing and response
    setTimeout(() => {
      setIsTyping(true)
    }, 2000)

    setTimeout(() => {
      setIsTyping(false)
      const artisanResponse: Message = {
        id: (Date.now() + 1).toString(),
        senderId: "artisan",
        senderType: "artisan",
        content:
          "That sounds perfect! I'll prepare some design options for you. Can you share your measurements or preferred size?",
        timestamp: new Date(),
        status: "sent",
        type: "text",
      }
      setMessages((prev) => [...prev, artisanResponse])
    }, 4000)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    })
  }

  const getStatusIcon = (status: Message["status"]) => {
    switch (status) {
      case "sending":
        return <Clock className="w-3 h-3 text-gray-400" />
      case "sent":
        return <Check className="w-3 h-3 text-gray-400" />
      case "delivered":
        return <CheckCheck className="w-3 h-3 text-gray-400" />
      case "read":
        return <CheckCheck className="w-3 h-3 text-blue-500" />
      default:
        return null
    }
  }

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        className="bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white shadow-sky hover:shadow-blue transition-all duration-300 transform hover:scale-105"
      >
        <MessageCircle className="w-4 h-4 mr-2" />
        Chat with Artisan
      </Button>
    )
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl h-[600px] flex flex-col overflow-hidden">
        {/* Chat Header */}
        <div className="bg-gradient-to-r from-sky-500 via-blue-500 to-indigo-600 p-4 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Avatar className="w-12 h-12 border-2 border-white">
                  <AvatarImage src={artisan.avatar || "/placeholder.svg"} alt={artisan.name} />
                  <AvatarFallback className="bg-white text-blue-600 font-bold">
                    {artisan.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                {artisan.isOnline && (
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-cyan-400 border-2 border-white rounded-full"></div>
                )}
              </div>
              <div>
                <h3 className="font-bold text-lg">{artisan.name}</h3>
                <p className="text-sm opacity-90">
                  {artisan.isOnline ? (
                    <span className="flex items-center">
                      <span className="w-2 h-2 bg-cyan-300 rounded-full mr-1 animate-pulse"></span>
                      Online now
                    </span>
                  ) : (
                    `Last seen ${artisan.lastSeen || "2 hours ago"}`
                  )}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
                <Phone className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
                <Video className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
                <MoreVertical className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/20"
                onClick={() => setIsOpen(false)}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Product Context Bar */}
        <div className="bg-gradient-to-r from-sky-50 to-blue-50 p-3 border-b border-sky-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-sky-100 rounded-lg flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-sky-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-blue-800">Discussing: Custom Embroidered Kurta</p>
              <p className="text-xs text-sky-600">Product ID: #{productId}</p>
            </div>
          </div>
        </div>

        {/* Messages Area */}
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.senderType === "customer" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`flex items-end space-x-2 max-w-[80%] ${msg.senderType === "customer" ? "flex-row-reverse space-x-reverse" : ""}`}
                >
                  {msg.senderType === "artisan" && (
                    <Avatar className="w-8 h-8">
                      <AvatarImage src={artisan.avatar || "/placeholder.svg"} alt={artisan.name} />
                      <AvatarFallback className="bg-sky-100 text-sky-600 text-xs">
                        {artisan.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                  )}
                  <div
                    className={`rounded-2xl px-4 py-2 ${
                      msg.senderType === "customer"
                        ? "bg-gradient-to-r from-sky-500 to-blue-600 text-white"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    <p className="text-sm">{msg.content}</p>
                    <div
                      className={`flex items-center justify-between mt-1 ${msg.senderType === "customer" ? "flex-row-reverse" : ""}`}
                    >
                      <span className={`text-xs ${msg.senderType === "customer" ? "text-sky-100" : "text-gray-500"}`}>
                        {formatTime(msg.timestamp)}
                      </span>
                      {msg.senderType === "customer" && <div className="ml-2">{getStatusIcon(msg.status)}</div>}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="flex items-end space-x-2">
                  <Avatar className="w-8 h-8">
                    <AvatarImage src={artisan.avatar || "/placeholder.svg"} alt={artisan.name} />
                    <AvatarFallback className="bg-sky-100 text-sky-600 text-xs">
                      {artisan.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="bg-gray-100 rounded-2xl px-4 py-2">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </ScrollArea>

        {/* Quick Replies */}
        <div className="px-4 py-2 border-t border-gray-100">
          <div className="flex flex-wrap gap-2">
            <Badge
              variant="outline"
              className="cursor-pointer hover:bg-sky-50 hover:border-sky-300 transition-colors duration-200"
              onClick={() => setMessage("Can you show me more color options?")}
            >
              More colors?
            </Badge>
            <Badge
              variant="outline"
              className="cursor-pointer hover:bg-blue-50 hover:border-blue-300 transition-colors duration-200"
              onClick={() => setMessage("What's the delivery time?")}
            >
              Delivery time?
            </Badge>
            <Badge
              variant="outline"
              className="cursor-pointer hover:bg-indigo-50 hover:border-indigo-300 transition-colors duration-200"
              onClick={() => setMessage("Can we schedule a video call?")}
            >
              Video call?
            </Badge>
          </div>
        </div>

        {/* Message Input */}
        <div className="p-4 border-t border-gray-100 bg-sky-50/30">
          <div className="flex items-end space-x-2">
            <div className="flex space-x-1">
              <Button
                variant="ghost"
                size="sm"
                className="text-gray-500 hover:text-sky-600 hover:bg-sky-50"
                onClick={() => fileInputRef.current?.click()}
              >
                <Paperclip className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-500 hover:text-blue-600 hover:bg-blue-50">
                <ImageIcon className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-500 hover:text-indigo-600 hover:bg-indigo-50">
                <Smile className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex-1">
              <Textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="min-h-[40px] max-h-[120px] resize-none border-sky-200 focus:border-blue-300 focus:ring-blue-200 rounded-2xl"
                rows={1}
              />
            </div>
            <Button
              onClick={sendMessage}
              disabled={!message.trim()}
              className="bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white rounded-full w-10 h-10 p-0 shadow-sky hover:shadow-blue transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Hidden file input */}
        <input ref={fileInputRef} type="file" className="hidden" accept="image/*,.pdf,.doc,.docx" multiple />
      </div>
    </div>
  )
}
