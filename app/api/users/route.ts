import { prisma } from '@/lib/db'
import { NextResponse } from 'next/server'

/**
 * GET /api/users
 * Fetches all users from the database
 * Returns user profile information
 */
export async function GET() {
  try {
    // Fetch all users with their wallet information
    const users = await prisma.user.findMany({
      include: {
        wallet: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    // Format response - exclude password for security
    const formattedUsers = users.map((user) => ({
      id: user.id,
      email: user.email,
      username: user.username,
      fullName: user.fullName,
      profilePhoto: user.profilePhoto,
      wallet: user.wallet,
      createdAt: user.createdAt,
    }))

    return NextResponse.json(formattedUsers)
  } catch (error) {
    console.error('Error fetching users:', error)
    return NextResponse.json(
      { error: 'Failed to fetch users' },
      { status: 500 }
    )
  }
}
