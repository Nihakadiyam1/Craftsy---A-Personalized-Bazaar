import Link from "next/link"
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-blue-900 via-indigo-900 to-sky-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-sky-500 via-blue-500 to-indigo-500 rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-sm">C</span>
              </div>
              <span className="text-xl font-bold text-sky-200">Craftsy</span>
            </div>
            <p className="text-blue-300 text-sm">
              Connecting India's skilled artisans with customers worldwide. Traditional craftsmanship meets modern
              convenience.
            </p>
            <div className="flex space-x-4">
              <Facebook className="w-5 h-5 text-blue-400 hover:text-sky-300 cursor-pointer transition-colors duration-200" />
              <Instagram className="w-5 h-5 text-blue-400 hover:text-cyan-300 cursor-pointer transition-colors duration-200" />
              <Twitter className="w-5 h-5 text-blue-400 hover:text-sky-300 cursor-pointer transition-colors duration-200" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4 text-sky-200">Quick Links</h3>
            <div className="space-y-2 text-sm">
              <Link href="/browse" className="block text-blue-300 hover:text-white">
                Browse Products
              </Link>
              <Link href="/browse/clothing" className="block text-blue-300 hover:text-white">
                Custom Clothing
              </Link>
              <Link href="/browse/ornaments" className="block text-blue-300 hover:text-white">
                Handcrafted Ornaments
              </Link>
              <Link href="/browse/gifts" className="block text-blue-300 hover:text-white">
                Personalized Gifts
              </Link>
              <Link href="/how-it-works" className="block text-blue-300 hover:text-white">
                How It Works
              </Link>
              <Link href="/auth/signin" className="block text-blue-300 hover:text-white">
                Sign In
              </Link>
              <Link href="/auth/signup" className="block text-blue-300 hover:text-white">
                Sign Up
              </Link>
            </div>
          </div>

          {/* For Artisans */}
          <div>
            <h3 className="font-semibold mb-4 text-sky-200">For Artisans</h3>
            <div className="space-y-2 text-sm">
              <Link href="/artisan-portal" className="block text-blue-300 hover:text-white">
                Join as Artisan
              </Link>
              <Link href="/artisan-benefits" className="block text-blue-300 hover:text-white">
                Benefits
              </Link>
              <Link href="/artisan-support" className="block text-blue-300 hover:text-white">
                Support
              </Link>
              <Link href="/success-stories" className="block text-blue-300 hover:text-white">
                Success Stories
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4 text-sky-200">Contact Us</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-sky-400" />
                <span className="text-blue-300">hello@craftsy.in</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-sky-400" />
                <span className="text-blue-300">+91 98765 43210</span>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-sky-400 mt-0.5" />
                <span className="text-blue-300">
                  123 Craft Street
                  <br />
                  Mumbai, Maharashtra 400001
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-blue-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-blue-400">
          <p>&copy; 2024 Craftsy. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms of Service
            </Link>
            <Link href="/refund" className="hover:text-white">
              Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
