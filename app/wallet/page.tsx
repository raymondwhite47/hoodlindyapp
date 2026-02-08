'use client'

import { useEffect, useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Coins, TrendingUp, Gift } from 'lucide-react'

interface WalletData {
  id: string
  userId: string
  credits: number
  user: {
    username: string
    fullName: string
    profilePhoto: string
  }
  lastUpdated: string
}

export default function WalletPage() {
  const [wallet, setWallet] = useState<WalletData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    /**
     * Fetch wallet data from the API
     * This connects to /api/wallet which queries the database
     * In a real app, we'd get the userId from authentication context
     */
    const fetchWallet = async () => {
      try {
        setLoading(true)
        // For demo purposes, we'll fetch the first user's wallet
        // In production, this would use the authenticated user's ID
        const usersResponse = await fetch('/api/users')
        const users = await usersResponse.json()
        
        if (users.length === 0) {
          throw new Error('No users found')
        }

        const firstUser = users[0]
        const walletResponse = await fetch(`/api/wallet?userId=${firstUser.id}`)
        
        if (!walletResponse.ok) {
          throw new Error('Failed to fetch wallet')
        }
        
        const walletData = await walletResponse.json()
        setWallet(walletData)
        setError(null)
      } catch (err) {
        console.error('Error fetching wallet:', err)
        setError('Failed to load wallet. Please try again later.')
      } finally {
        setLoading(false)
      }
    }

    fetchWallet()
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A0A0A] to-[#1a1a1a] text-white">
      {/* Header */}
      <div className="border-b border-[#00C8FF]/20 py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-2 text-[#00C8FF]">HoodCoins Wallet</h1>
          <p className="text-gray-400">Manage your credits and earn rewards</p>
        </div>
      </div>

      {/* Content */}
      <div className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Loading State */}
          {loading && (
            <div className="text-center py-12">
              <p className="text-gray-400">Loading wallet...</p>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="bg-[#FF4F4F]/10 border border-[#FF4F4F] rounded-lg p-4 text-[#FF4F4F] mb-6">
              {error}
            </div>
          )}

          {/* Wallet Content */}
          {!loading && wallet && (
            <>
              {/* Balance Card */}
              <Card className="bg-gradient-to-br from-[#00C8FF]/20 to-[#FFD85B]/20 border-[#00C8FF]/30 p-8 mb-8">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-gray-400 mb-2">Total HoodCoins Balance</p>
                    <h2 className="text-5xl font-bold text-[#00C8FF] mb-4">
                      {wallet.credits.toLocaleString()}
                    </h2>
                    <p className="text-gray-400 text-sm">
                      Last updated: {new Date(wallet.lastUpdated).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="w-16 h-16 rounded-full bg-[#FFD85B]/20 flex items-center justify-center">
                    <Coins size={32} className="text-[#FFD85B]" />
                  </div>
                </div>
              </Card>

              {/* Quick Actions */}
              <div className="grid md:grid-cols-3 gap-4 mb-8">
                <Button className="bg-[#00C8FF] hover:bg-[#00C8FF]/80 text-black font-semibold h-12">
                  Add Credits
                </Button>
                <Button variant="outline" className="border-[#00C8FF] text-[#00C8FF] hover:bg-[#00C8FF]/10 h-12">
                  Transfer Credits
                </Button>
                <Button variant="outline" className="border-[#FFD85B] text-[#FFD85B] hover:bg-[#FFD85B]/10 h-12">
                  Redeem Rewards
                </Button>
              </div>

              {/* Stats Grid */}
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                {/* Earned This Month */}
                <Card className="bg-[#1a1a1a] border-[#00C8FF]/20 p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-[#4FFF9F]/20 flex items-center justify-center">
                      <TrendingUp size={20} className="text-[#4FFF9F]" />
                    </div>
                    <h3 className="font-semibold text-white">Earned This Month</h3>
                  </div>
                  <p className="text-3xl font-bold text-[#4FFF9F]">+125</p>
                  <p className="text-xs text-gray-500 mt-2">From auctions and activities</p>
                </Card>

                {/* Spent This Month */}
                <Card className="bg-[#1a1a1a] border-[#00C8FF]/20 p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-[#FF4F4F]/20 flex items-center justify-center">
                      <Coins size={20} className="text-[#FF4F4F]" />
                    </div>
                    <h3 className="font-semibold text-white">Spent This Month</h3>
                  </div>
                  <p className="text-3xl font-bold text-[#FF4F4F]">-45</p>
                  <p className="text-xs text-gray-500 mt-2">On bids and purchases</p>
                </Card>

                {/* Rewards Available */}
                <Card className="bg-[#1a1a1a] border-[#00C8FF]/20 p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-[#FFD85B]/20 flex items-center justify-center">
                      <Gift size={20} className="text-[#FFD85B]" />
                    </div>
                    <h3 className="font-semibold text-white">Rewards Available</h3>
                  </div>
                  <p className="text-3xl font-bold text-[#FFD85B]">3</p>
                  <p className="text-xs text-gray-500 mt-2">Claim your rewards</p>
                </Card>
              </div>

              {/* Transaction History */}
              <Card className="bg-[#1a1a1a] border-[#00C8FF]/20 p-6">
                <h3 className="text-xl font-semibold text-white mb-6">Recent Transactions</h3>
                
                <div className="space-y-4">
                  {/* Sample transactions */}
                  <div className="flex items-center justify-between py-3 border-b border-[#00C8FF]/10">
                    <div>
                      <p className="font-semibold text-white">Auction Win - Electric Scooter</p>
                      <p className="text-sm text-gray-500">Jan 28, 2026</p>
                    </div>
                    <p className="text-lg font-bold text-[#4FFF9F]">+50</p>
                  </div>

                  <div className="flex items-center justify-between py-3 border-b border-[#00C8FF]/10">
                    <div>
                      <p className="font-semibold text-white">Bid Placed - Vintage Watch</p>
                      <p className="text-sm text-gray-500">Jan 27, 2026</p>
                    </div>
                    <p className="text-lg font-bold text-[#FF4F4F]">-25</p>
                  </div>

                  <div className="flex items-center justify-between py-3 border-b border-[#00C8FF]/10">
                    <div>
                      <p className="font-semibold text-white">Community Contribution Bonus</p>
                      <p className="text-sm text-gray-500">Jan 26, 2026</p>
                    </div>
                    <p className="text-lg font-bold text-[#4FFF9F]">+75</p>
                  </div>

                  <div className="flex items-center justify-between py-3">
                    <div>
                      <p className="font-semibold text-white">Referral Reward</p>
                      <p className="text-sm text-gray-500">Jan 25, 2026</p>
                    </div>
                    <p className="text-lg font-bold text-[#4FFF9F]">+25</p>
                  </div>
                </div>

                <Button variant="outline" className="w-full mt-6 border-[#00C8FF] text-[#00C8FF] hover:bg-[#00C8FF]/10">
                  View All Transactions
                </Button>
              </Card>

              {/* Rewards Shop */}
              <div className="mt-8">
                <h3 className="text-2xl font-bold text-white mb-6">Rewards Shop</h3>
                
                <div className="grid md:grid-cols-3 gap-6">
                  {/* Reward Item 1 */}
                  <Card className="bg-[#1a1a1a] border-[#00C8FF]/20 overflow-hidden hover:border-[#00C8FF]/50 transition-colors">
                    <div className="h-32 bg-gradient-to-br from-[#00C8FF]/20 to-[#FFD85B]/20 flex items-center justify-center">
                      <Gift size={48} className="text-[#FFD85B]" />
                    </div>
                    <div className="p-4">
                      <h4 className="font-semibold text-white mb-2">Premium Badge</h4>
                      <p className="text-sm text-gray-400 mb-4">Show your status in the community</p>
                      <div className="flex items-center justify-between">
                        <span className="text-[#FFD85B] font-bold">500 coins</span>
                        <Button size="sm" className="bg-[#00C8FF] hover:bg-[#00C8FF]/80 text-black">
                          Claim
                        </Button>
                      </div>
                    </div>
                  </Card>

                  {/* Reward Item 2 */}
                  <Card className="bg-[#1a1a1a] border-[#00C8FF]/20 overflow-hidden hover:border-[#00C8FF]/50 transition-colors">
                    <div className="h-32 bg-gradient-to-br from-[#00C8FF]/20 to-[#FFD85B]/20 flex items-center justify-center">
                      <Coins size={48} className="text-[#00C8FF]" />
                    </div>
                    <div className="p-4">
                      <h4 className="font-semibold text-white mb-2">Bonus Credits</h4>
                      <p className="text-sm text-gray-400 mb-4">Get 100 extra HoodCoins</p>
                      <div className="flex items-center justify-between">
                        <span className="text-[#FFD85B] font-bold">250 coins</span>
                        <Button size="sm" className="bg-[#00C8FF] hover:bg-[#00C8FF]/80 text-black">
                          Claim
                        </Button>
                      </div>
                    </div>
                  </Card>

                  {/* Reward Item 3 */}
                  <Card className="bg-[#1a1a1a] border-[#00C8FF]/20 overflow-hidden hover:border-[#00C8FF]/50 transition-colors">
                    <div className="h-32 bg-gradient-to-br from-[#00C8FF]/20 to-[#FFD85B]/20 flex items-center justify-center">
                      <TrendingUp size={48} className="text-[#4FFF9F]" />
                    </div>
                    <div className="p-4">
                      <h4 className="font-semibold text-white mb-2">VIP Status</h4>
                      <p className="text-sm text-gray-400 mb-4">Unlock exclusive features</p>
                      <div className="flex items-center justify-between">
                        <span className="text-[#FFD85B] font-bold">1000 coins</span>
                        <Button size="sm" className="bg-[#00C8FF] hover:bg-[#00C8FF]/80 text-black">
                          Claim
                        </Button>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
