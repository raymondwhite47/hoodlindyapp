'use client'

import { useEffect, useState, useRef, useCallback } from 'react'
import dynamic from 'next/dynamic'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Heart, MessageCircle, MapPin, Zap, Plus } from 'lucide-react'
import Link from 'next/link'

/**
 * HomeFeed Component
 * 
 * Displays a live-updating feed of community posts with:
 * - Interactive map showing current neighborhood
 * - Glowing post cards with neighborhood-specific colors
 * - Real-time scroll with smooth animations
 * - Floating action button for creating posts/events
 * 
 * Features:
 * - Live updates every 5 seconds
 * - Neighborhood color coding for visual hierarchy
 * - Smooth card animations and hover effects
 * - Responsive design for mobile and desktop
 */

// Dynamically import map to avoid SSR issues
const NeighborhoodMap = dynamic(() => import('./NeighborhoodMap'), {
  ssr: false,
  loading: () => <div className="h-64 bg-[#1a1a1a] animate-pulse rounded-lg" />
})

interface Post {
  id: string
  title: string
  content: string
  authorUsername: string
  neighborhood: string
  neighborhoodColor?: string
  likesCount: number
  commentsCount: number
  createdAt: string
  imageUrl?: string
}

interface Neighborhood {
  id: string
  name: string
  color: string
  centerLat: number
  centerLng: number
}

export default function HomeFeed() {
  const [posts, setPosts] = useState<Post[]>([])
  const [neighborhoods, setNeighborhoods] = useState<Neighborhood[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [currentNeighborhood, setCurrentNeighborhood] = useState<Neighborhood | null>(null)
  const feedRef = useRef<HTMLDivElement>(null)
  const updateIntervalRef = useRef<NodeJS.Timeout | null>(null)

  /**
   * Fetch neighborhoods from API
   * Used to get neighborhood data and color coding
   */
  const fetchNeighborhoods = useCallback(async () => {
    try {
      const response = await fetch('/api/neighborhoods')
      if (!response.ok) throw new Error('Failed to fetch neighborhoods')
      const data = await response.json()
      setNeighborhoods(data)
      // Set first neighborhood as current (or user's selected neighborhood)
      if (data.length > 0) {
        setCurrentNeighborhood(data[0])
      }
    } catch (err) {
      console.error('Error fetching neighborhoods:', err)
    }
  }, [])

  /**
   * Fetch posts from API
   * Implements live-updating feed with 5-second refresh interval
   */
  const fetchPosts = useCallback(async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/posts')
      if (!response.ok) throw new Error('Failed to fetch posts')
      
      const data = await response.json()
      
      // Enrich posts with neighborhood color information
      const enrichedPosts = data.map((post: Post) => {
        const neighborhood = neighborhoods.find(n => n.name === post.neighborhood)
        return {
          ...post,
          neighborhoodColor: neighborhood?.color || '#00C8FF'
        }
      })
      
      setPosts(enrichedPosts)
      setError(null)
    } catch (err) {
      console.error('Error fetching posts:', err)
      setError('Failed to load posts. Please try again later.')
    } finally {
      setLoading(false)
    }
  }, [neighborhoods])

  /**
   * Initialize data fetching and set up live update interval
   * Fetches neighborhoods first, then posts, then sets up 5-second refresh
   */
  useEffect(() => {
    // Initial fetch
    fetchNeighborhoods()
    
    // Fetch posts after neighborhoods are loaded
    const timer = setTimeout(() => {
      fetchPosts()
    }, 100)

    return () => clearTimeout(timer)
  }, [fetchNeighborhoods, fetchPosts])

  /**
   * Set up live update interval
   * Refreshes posts every 5 seconds for real-time feel
   * This creates the "live-updating scroll" effect
   */
  useEffect(() => {
    if (neighborhoods.length > 0) {
      // Initial fetch
      fetchPosts()
      
      // Set up interval for live updates
      updateIntervalRef.current = setInterval(() => {
        fetchPosts()
      }, 5000) // Update every 5 seconds
    }

    return () => {
      if (updateIntervalRef.current) {
        clearInterval(updateIntervalRef.current)
      }
    }
  }, [neighborhoods, fetchPosts])

  /**
   * Get color for neighborhood
   * Returns hex color code for visual consistency
   */
  const getNeighborhoodColor = (neighborhoodName: string): string => {
    const neighborhood = neighborhoods.find(n => n.name === neighborhoodName)
    return neighborhood?.color || '#00C8FF'
  }

  /**
   * Format relative time (e.g., "2 hours ago")
   */
  const formatTimeAgo = (dateString: string): string => {
    const date = new Date(dateString)
    const now = new Date()
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000)
    
    if (seconds < 60) return 'just now'
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`
    return `${Math.floor(seconds / 86400)}d ago`
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A0A0A] to-[#1a1a1a] text-white pb-24">
      {/* Map Section - Top of Feed */}
      <div className="sticky top-0 z-40 bg-[#0A0A0A]/95 backdrop-blur border-b border-[#00C8FF]/20 py-4">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center gap-2 mb-3">
            <MapPin size={20} className="text-[#00C8FF]" />
            <h2 className="text-lg font-semibold">
              {currentNeighborhood ? `${currentNeighborhood.name} Hood` : 'Your Neighborhood'}
            </h2>
          </div>
          
          {/* Interactive Map */}
          <div className="rounded-lg overflow-hidden border border-[#00C8FF]/30 shadow-lg shadow-[#00C8FF]/10">
            <NeighborhoodMap 
              neighborhoods={neighborhoods}
              currentNeighborhood={currentNeighborhood}
              onNeighborhoodSelect={setCurrentNeighborhood}
            />
          </div>
        </div>
      </div>

      {/* Feed Container */}
      <div className="max-w-2xl mx-auto px-4 py-8" ref={feedRef}>
        {/* Loading State */}
        {loading && posts.length === 0 && (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-48 bg-[#1a1a1a] rounded-lg animate-pulse border border-[#00C8FF]/10" />
            ))}
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-[#FF4F4F]/10 border border-[#FF4F4F] rounded-lg p-4 text-[#FF4F4F] mb-6">
            {error}
          </div>
        )}

        {/* Posts Feed */}
        {!loading && posts.length > 0 && (
          <div className="space-y-6">
            {posts.map((post) => {
              const color = getNeighborhoodColor(post.neighborhood)
              
              return (
                <div
                  key={post.id}
                  className="group animate-in fade-in slide-in-from-bottom-4 duration-500"
                >
                  {/* Glowing Post Card */}
                  <Card 
                    className="relative bg-[#1a1a1a] border-[#00C8FF]/20 overflow-hidden hover:border-[#00C8FF]/50 transition-all duration-300 hover:shadow-lg"
                    style={{
                      boxShadow: `0 0 20px ${color}20, inset 0 0 20px ${color}10`
                    }}
                  >
                    {/* Animated Glow Border */}
                    <div 
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                      style={{
                        background: `radial-gradient(circle at top right, ${color}20, transparent 70%)`
                      }}
                    />

                    {/* Post Header */}
                    <div className="relative p-4 border-b border-[#00C8FF]/20">
                      <div className="flex items-start gap-3">
                        {/* Avatar with Neighborhood Color */}
                        <div 
                          className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-semibold text-sm"
                          style={{
                            backgroundColor: `${color}30`,
                            color: color,
                            border: `2px solid ${color}50`
                          }}
                        >
                          {post.authorUsername.charAt(0).toUpperCase()}
                        </div>
                        
                        <div className="flex-1">
                          <p className="font-semibold text-white">{post.authorUsername}</p>
                          <div className="flex items-center gap-2 text-xs text-gray-400">
                            <span 
                              className="px-2 py-1 rounded-full text-xs font-medium"
                              style={{
                                backgroundColor: `${color}20`,
                                color: color
                              }}
                            >
                              {post.neighborhood}
                            </span>
                            <span>{formatTimeAgo(post.createdAt)}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Post Content */}
                    <div className="relative p-4">
                      <h3 className="text-lg font-semibold text-white mb-2">{post.title}</h3>
                      <p className="text-gray-300 mb-4 leading-relaxed">{post.content}</p>

                      {/* Post Image Placeholder */}
                      {post.imageUrl && (
                        <div 
                          className="relative h-48 rounded mb-4 flex items-center justify-center overflow-hidden border border-[#00C8FF]/20"
                          style={{
                            background: `linear-gradient(135deg, ${color}15, ${color}05)`
                          }}
                        >
                          <div className="text-center">
                            <p className="text-[#00C8FF] text-sm">Post Image</p>
                            <p className="text-gray-500 text-xs mt-1">{post.imageUrl}</p>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Post Footer - Engagement */}
                    <div className="relative px-4 py-3 border-t border-[#00C8FF]/20 flex gap-6 bg-[#0A0A0A]/50">
                      <button 
                        className="flex items-center gap-2 text-gray-400 hover:text-[#00C8FF] transition-colors group/btn"
                        style={{
                          color: 'inherit'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.color = color
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.color = 'rgb(156, 163, 175)'
                        }}
                      >
                        <Heart size={18} className="group-hover/btn:fill-current" />
                        <span className="text-sm">{post.likesCount}</span>
                      </button>
                      
                      <button 
                        className="flex items-center gap-2 text-gray-400 hover:text-[#00C8FF] transition-colors"
                        style={{
                          color: 'inherit'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.color = color
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.color = 'rgb(156, 163, 175)'
                        }}
                      >
                        <MessageCircle size={18} />
                        <span className="text-sm">{post.commentsCount}</span>
                      </button>
                    </div>
                  </Card>
                </div>
              )
            })}
          </div>
        )}

        {/* Empty State */}
        {!loading && posts.length === 0 && !error && (
          <div className="text-center py-12">
            <Zap size={48} className="mx-auto text-[#00C8FF]/50 mb-4" />
            <p className="text-gray-400 mb-4">No posts yet in your neighborhood</p>
            <p className="text-gray-500 text-sm mb-6">Be the first to share what's happening!</p>
            <Link href="/community">
              <Button className="bg-[#00C8FF] hover:bg-[#00C8FF]/80 text-black font-semibold">
                Create First Post
              </Button>
            </Link>
          </div>
        )}
      </div>

      {/* Floating Action Button - Create Post/Event */}
      <div className="fixed bottom-24 right-6 z-50">
        <div className="flex flex-col gap-3">
          {/* Secondary FAB - Create Event */}
          <Link href="/community?type=event">
            <button 
              className="w-14 h-14 rounded-full bg-[#FFD85B] hover:bg-[#FFD85B]/90 text-black shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group"
              title="Create Event"
            >
              <Zap size={24} className="group-hover:scale-110 transition-transform" />
            </button>
          </Link>

          {/* Primary FAB - Create Post */}
          <Link href="/community">
            <button 
              className="w-16 h-16 rounded-full bg-[#00C8FF] hover:bg-[#00C8FF]/90 text-black shadow-2xl hover:shadow-[0_0_30px_#00C8FF] transition-all duration-300 flex items-center justify-center group"
              title="Create Post"
            >
              <Plus size={28} className="group-hover:scale-110 transition-transform" />
            </button>
          </Link>
        </div>

        {/* Floating Label */}
        <div className="absolute bottom-20 right-20 bg-[#1a1a1a] border border-[#00C8FF]/30 rounded-lg px-3 py-2 text-xs text-gray-300 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          Create Post or Event
        </div>
      </div>

      {/* Live Update Indicator */}
      {!loading && (
        <div className="fixed bottom-6 left-6 flex items-center gap-2 text-xs text-gray-400">
          <div className="w-2 h-2 rounded-full bg-[#4FFF9F] animate-pulse" />
          <span>Live updates</span>
        </div>
      )}
    </div>
  )
}
