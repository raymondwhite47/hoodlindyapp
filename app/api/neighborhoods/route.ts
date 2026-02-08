/**
 * GET /api/neighborhoods
 * 
 * Fetches all neighborhoods from the database
 * Returns neighborhood data including:
 * - id: Unique identifier
 * - name: Neighborhood name
 * - color: Hex color code for visual identification
 * - centerLat: Center latitude for map display
 * - centerLng: Center longitude for map display
 * 
 * Used by:
 * - HomeFeed component for map display
 * - Post filtering by neighborhood
 * - Neighborhood selection
 */

import { prisma } from '@/lib/db'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    // Fetch all neighborhoods from database
    const neighborhoods = await prisma.neighborhood.findMany({
      select: {
        id: true,
        name: true,
        color: true,
        centerLat: true,
        centerLng: true,
      },
      orderBy: {
        name: 'asc'
      }
    })

    return NextResponse.json(neighborhoods)
  } catch (error) {
    console.error('Error fetching neighborhoods:', error)
    return NextResponse.json(
      { error: 'Failed to fetch neighborhoods' },
      { status: 500 }
    )
  }
}
