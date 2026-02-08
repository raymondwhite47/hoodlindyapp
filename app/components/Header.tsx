'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'

/**
 * Header Component
 * Main navigation bar with logo and menu links
 * Features:
 * - Responsive navigation with mobile support
 * - Brand logo integration
 * - Neon aesthetic with electric blue (#00C8FF) accent
 * - Sticky positioning for easy access
 */
export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#202020] bg-[#0A0A0A]/95 backdrop-blur supports-[backdrop-filter]:bg-[#0A0A0A]/60">
      <div className="container flex h-16 items-center justify-between px-4">
        {/* Logo Section */}
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <div className="relative w-8 h-8">
            <Image
              src="/images/logos/logo-emblem.png"
              alt="In the Hood"
              width={32}
              height={32}
              className="object-contain"
            />
          </div>
          <span className="font-bold text-lg text-[#00C8FF] hidden sm:inline">In the Hood</span>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/marketplace" className="text-sm text-gray-400 hover:text-[#00C8FF] transition-colors">
            Marketplace
          </Link>
          <Link href="/community" className="text-sm text-gray-400 hover:text-[#00C8FF] transition-colors">
            Community
          </Link>
          <Link href="/wallet" className="text-sm text-gray-400 hover:text-[#00C8FF] transition-colors">
            Wallet
          </Link>
          <Link href="/messages" className="text-sm text-gray-400 hover:text-[#00C8FF] transition-colors">
            Messages
          </Link>
        </nav>

        {/* Auth Buttons */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" className="text-gray-400 hover:text-[#00C8FF]">
            Sign In
          </Button>
          <Button size="sm" className="bg-[#00C8FF] text-[#0A0A0A] hover:bg-[#00C8FF]/90 font-semibold">
            Join Now
          </Button>
        </div>
      </div>
    </header>
  )
}
