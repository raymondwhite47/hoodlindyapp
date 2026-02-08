'use client'

import { useEffect, useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Image from 'next/image'

interface Auction {
  id: string
  title: string
  itemImage: string
  startingPrice: number
  currentBid: number
  endsAt: string
  sellerUsername: string
  neighborhood: string
  bidCount: number
  createdAt: string
}

export default function MarketplacePage() {
  const [auctions, setAuctions] = useState<Auction[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    /**
     * Fetch auctions from the API
     * This connects to /api/auctions which queries the database
     */
    const fetchAuctions = async () => {
      try {
        setLoading(true)
        const response = await fetch('/api/auctions')
        
        if (!response.ok) {
          throw new Error('Failed to fetch auctions')
        }
        
        const data = await response.json()
        setAuctions(data)
        setError(null)
      } catch (err) {
        console.error('Error fetching auctions:', err)
        setError('Failed to load auctions. Please try again later.')
      } finally {
        setLoading(false)
      }
    }

    fetchAuctions()
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A0A0A] to-[#1a1a1a] text-white">
      {/* Header */}
      <div className="border-b border-[#00C8FF]/20 py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-2 text-[#00C8FF]">Marketplace</h1>
          <p className="text-gray-400">Discover and bid on items from your neighborhood</p>
        </div>
      </div>

      {/* Filters */}
      <div className="border-b border-[#00C8FF]/20 py-6 px-4">
        <div className="max-w-6xl mx-auto flex gap-4 flex-wrap">
          <Button variant="outline" className="border-[#00C8FF] text-[#00C8FF] hover:bg-[#00C8FF]/10">
            All Neighborhoods
          </Button>
          <Button variant="outline" className="border-[#00C8FF] text-[#00C8FF] hover:bg-[#00C8FF]/10">
            Downtown
          </Button>
          <Button variant="outline" className="border-[#FFD85B] text-[#FFD85B] hover:bg-[#FFD85B]/10">
            Ended
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Loading State */}
          {loading && (
            <div className="text-center py-12">
              <p className="text-gray-400">Loading auctions...</p>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="bg-[#FF4F4F]/10 border border-[#FF4F4F] rounded-lg p-4 text-[#FF4F4F] mb-6">
              {error}
            </div>
          )}

          {/* Auctions Grid */}
          {!loading && auctions.length > 0 && (
            <>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {auctions.map((auction) => (
                  <Card key={auction.id} className="bg-[#1a1a1a] border-[#00C8FF]/20 overflow-hidden hover:border-[#00C8FF]/50 transition-colors">
                    {/* Image */}
                    <div className="relative h-48 bg-gradient-to-br from-[#00C8FF]/20 to-[#FFD85B]/20 flex items-center justify-center">
                      <div className="text-center">
                        <p className="text-[#00C8FF] text-sm">Item Image</p>
                        <p className="text-gray-500 text-xs mt-1">{auction.itemImage}</p>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-4">
                      <h3 className="text-lg font-semibold text-white mb-2">{auction.title}</h3>
                      
                      {/* Location */}
                      <p className="text-sm text-gray-400 mb-4">{auction.neighborhood}</p>

                      {/* Pricing */}
                      <div className="mb-4">
                        <p className="text-xs text-gray-500 mb-1">Current Bid</p>
                        <p className="text-2xl font-bold text-[#00C8FF]">${auction.currentBid.toFixed(2)}</p>
                        <p className="text-xs text-gray-500 mt-1">Starting: ${auction.startingPrice.toFixed(2)}</p>
                      </div>

                      {/* Bid Count */}
                      <p className="text-sm text-gray-400 mb-4">{auction.bidCount} bid{auction.bidCount !== 1 ? 's' : ''}</p>

                      {/* Seller */}
                      <p className="text-sm text-gray-400 mb-4">Seller: <span className="text-[#00C8FF]">{auction.sellerUsername}</span></p>

                      {/* Action Button */}
                      <Button className="w-full bg-[#00C8FF] hover:bg-[#00C8FF]/80 text-black font-semibold">
                        Place Bid
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>

              {/* Pagination */}
              <div className="text-center text-gray-400">
                Showing {auctions.length} of {auctions.length} auctions
              </div>
            </>
          )}

          {/* Empty State */}
          {!loading && auctions.length === 0 && !error && (
            <div className="text-center py-12">
              <p className="text-gray-400 mb-4">No auctions found</p>
              <Button className="bg-[#00C8FF] hover:bg-[#00C8FF]/80 text-black font-semibold">
                Create Auction
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
