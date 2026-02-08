"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { MapPin, ShoppingBag, Users, Wallet, MessageSquare } from "lucide-react"

/**
 * Main navigation component for In the Hood
 * Displays logo, navigation links, and auth buttons
 * Uses Electric Blue (#00C8FF) for primary actions
 */
export function Navigation() {
  return (
    <nav className="sticky top-0 z-50 border-b border-slate-800 bg-black/95 backdrop-blur supports-[backdrop-filter]:bg-black/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center">
              <MapPin className="w-5 h-5 text-black font-bold" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              In the Hood
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/marketplace" className="flex items-center gap-2 text-slate-300 hover:text-cyan-400 transition-colors">
              <ShoppingBag className="w-4 h-4" />
              <span>Marketplace</span>
            </Link>
            <Link href="/community" className="flex items-center gap-2 text-slate-300 hover:text-cyan-400 transition-colors">
              <Users className="w-4 h-4" />
              <span>Community</span>
            </Link>
            <Link href="/wallet" className="flex items-center gap-2 text-slate-300 hover:text-cyan-400 transition-colors">
              <Wallet className="w-4 h-4" />
              <span>Wallet</span>
            </Link>
            <Link href="/messages" className="flex items-center gap-2 text-slate-300 hover:text-cyan-400 transition-colors">
              <MessageSquare className="w-4 h-4" />
              <span>Messages</span>
            </Link>
          </div>

          {/* Auth Buttons */}
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="text-slate-300 hover:text-cyan-400">
              Sign In
            </Button>
            <Button className="bg-gradient-to-r from-cyan-400 to-blue-500 text-black hover:from-cyan-300 hover:to-blue-400 font-semibold">
              Join Now
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
