"use client"

import Link from "next/link"
import { MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react"

/**
 * Footer component for In the Hood
 * Displays links, social media, and copyright information
 */
export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center">
                <MapPin className="w-5 h-5 text-black" />
              </div>
              <span className="text-lg font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                In the Hood
              </span>
            </div>
            <p className="text-slate-400 text-sm">
              Hyperlocal marketplace connecting communities through real-time auctions and social commerce.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="font-semibold text-white mb-4">Product</h3>
            <ul className="space-y-2">
              <li><Link href="/marketplace" className="text-slate-400 hover:text-cyan-400 transition-colors text-sm">Marketplace</Link></li>
              <li><Link href="/auctions" className="text-slate-400 hover:text-cyan-400 transition-colors text-sm">Auctions</Link></li>
              <li><Link href="/community" className="text-slate-400 hover:text-cyan-400 transition-colors text-sm">Community</Link></li>
              <li><Link href="/wallet" className="text-slate-400 hover:text-cyan-400 transition-colors text-sm">HoodCoins</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-slate-400 hover:text-cyan-400 transition-colors text-sm">About</Link></li>
              <li><Link href="/blog" className="text-slate-400 hover:text-cyan-400 transition-colors text-sm">Blog</Link></li>
              <li><Link href="/careers" className="text-slate-400 hover:text-cyan-400 transition-colors text-sm">Careers</Link></li>
              <li><Link href="/contact" className="text-slate-400 hover:text-cyan-400 transition-colors text-sm">Contact</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold text-white mb-4">Legal</h3>
            <ul className="space-y-2">
              <li><Link href="/privacy" className="text-slate-400 hover:text-cyan-400 transition-colors text-sm">Privacy</Link></li>
              <li><Link href="/terms" className="text-slate-400 hover:text-cyan-400 transition-colors text-sm">Terms</Link></li>
              <li><Link href="/cookies" className="text-slate-400 hover:text-cyan-400 transition-colors text-sm">Cookies</Link></li>
              <li><Link href="/security" className="text-slate-400 hover:text-cyan-400 transition-colors text-sm">Security</Link></li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm">
              © 2026 In the Hood. All rights reserved.
            </p>
            
            {/* Social Links */}
            <div className="flex items-center gap-4">
              <a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
