import { prisma } from '@/lib/db'
import { NextResponse } from 'next/server'

/**
 * GET /api/auctions
 * Fetches all auctions from the database
 * Returns auction listings with seller information
 */
export async function GET() {
  try {
    // Fetch all auctions with related data
    const auctions = await prisma.auction.findMany({
      include: {
        bids: {
          orderBy: {
            createdAt: 'desc',
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    // Transform data to match frontend expectations
    const formattedAuctions = auctions.map((auction) => ({
      id: auction.id,
      title: auction.title,
      itemImage: auction.itemImage,
      startingPrice: parseFloat(auction.startingPrice.toString()),
      currentBid: parseFloat(auction.currentBid.toString()),
      endsAt: auction.endsAt,
      sellerUsername: auction.sellerUsername,
      neighborhood: auction.neighborhood,
      bidCount: auction.bids.length,
      createdAt: auction.createdAt,
    }))

    return NextResponse.json(formattedAuctions)
  } catch (error) {
    console.error('Error fetching auctions:', error)
    return NextResponse.json(
      { error: 'Failed to fetch auctions' },
      { status: 500 }
    )
  }
}
