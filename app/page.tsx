'use client'

import dynamic from 'next/dynamic'

/**
 * Home Page
 * 
 * Displays the enhanced home feed with:
 * - Interactive neighborhood map
 * - Live-updating community posts
 * - Glowing post cards with neighborhood colors
 * - Floating action button for creating posts/events
 * 
 * Uses dynamic import to avoid SSR issues with map component
 */

// Dynamically import HomeFeed to avoid SSR issues with Leaflet
const HomeFeed = dynamic(() => import('./components/HomeFeed'), {
  ssr: false,
  loading: () => (
    <div className="min-h-screen bg-gradient-to-b from-[#0A0A0A] to-[#1a1a1a] flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 rounded-full border-2 border-[#00C8FF] border-t-transparent animate-spin mx-auto mb-4" />
        <p className="text-gray-400">Loading your neighborhood feed...</p>
      </div>
    </div>
  )
})

export default function Home() {
  return <HomeFeed />
}
