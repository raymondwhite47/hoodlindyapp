'use client'

import Link from 'next/link'
import Image from 'next/image'

/**
 * Footer Component
 * Main footer with brand logo, navigation links, and copyright
 * Features:
 * - Brand logo integration
 * - Organized link sections (Product, Company, Legal)
 * - Dark aesthetic matching neon design
 * - Responsive layout
 */
export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-[#202020] bg-[#0A0A0A] py-12">
      <div className="container px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="relative w-8 h-8">
                <Image
                  src="/images/logos/logo-emblem.png"
                  alt="In the Hood"
                  width={32}
                  height={32}
                  className="object-contain"
                />
              </div>
              <span className="font-bold text-lg text-[#00C8FF]">In the Hood</span>
            </div>
            <p className="text-sm text-gray-400">
              Hyperlocal marketplace connecting communities through real-time auctions and social commerce.
            </p>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Product</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/marketplace" className="text-sm text-gray-400 hover:text-[#00C8FF] transition-colors">
                  Marketplace
                </Link>
              </li>
              <li>
                <Link href="/marketplace" className="text-sm text-gray-400 hover:text-[#00C8FF] transition-colors">
                  Auctions
                </Link>
              </li>
              <li>
                <Link href="/community" className="text-sm text-gray-400 hover:text-[#00C8FF] transition-colors">
                  Community
                </Link>
              </li>
              <li>
                <Link href="/wallet" className="text-sm text-gray-400 hover:text-[#00C8FF] transition-colors">
                  HoodCoins
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-sm text-gray-400 hover:text-[#00C8FF] transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-400 hover:text-[#00C8FF] transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-400 hover:text-[#00C8FF] transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-400 hover:text-[#00C8FF] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Legal</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-sm text-gray-400 hover:text-[#00C8FF] transition-colors">
                  Privacy
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-400 hover:text-[#00C8FF] transition-colors">
                  Terms
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-400 hover:text-[#00C8FF] transition-colors">
                  Cookies
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-400 hover:text-[#00C8FF] transition-colors">
                  Security
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-[#202020] pt-8">
          <p className="text-sm text-gray-500 text-center">
            © {currentYear} In the Hood. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
