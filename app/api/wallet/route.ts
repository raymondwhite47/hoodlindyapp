import { prisma } from '@/lib/db'
import { NextResponse } from 'next/server'

/**
 * GET /api/wallet
 * Fetches wallet information for a user
 * Query parameter: userId (required)
 */
export async function GET(request: Request) {
  try {
    // Extract userId from query parameters
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')

    if (!userId) {
      return NextResponse.json(
        { error: 'userId query parameter is required' },
        { status: 400 }
      )
    }

    // Fetch wallet for the user
    const wallet = await prisma.wallet.findUnique({
      where: { userId },
      include: {
        user: {
          select: {
            username: true,
            fullName: true,
            profilePhoto: true,
          },
        },
      },
    })

    if (!wallet) {
      return NextResponse.json(
        { error: 'Wallet not found' },
        { status: 404 }
      )
    }

    // Format response
    const formattedWallet = {
      id: wallet.id,
      userId: wallet.userId,
      credits: wallet.credits,
      user: wallet.user,
      lastUpdated: wallet.lastUpdated,
    }

    return NextResponse.json(formattedWallet)
  } catch (error) {
    console.error('Error fetching wallet:', error)
    return NextResponse.json(
      { error: 'Failed to fetch wallet' },
      { status: 500 }
    )
  }
}
