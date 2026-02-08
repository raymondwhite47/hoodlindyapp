import { prisma } from '@/lib/db'
import { NextResponse } from 'next/server'

/**
 * GET /api/posts
 * Fetches all community posts from the database
 * Returns posts with author and comment information
 */
export async function GET() {
  try {
    // Fetch all posts with related data
    const posts = await prisma.post.findMany({
      include: {
        comments: {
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
    const formattedPosts = posts.map((post) => ({
      id: post.id,
      title: post.title,
      imageUrl: post.imageUrl,
      content: post.content,
      authorUsername: post.authorUsername,
      neighborhood: post.neighborhood,
      likesCount: post.likesCount,
      commentsCount: post.commentsCount,
      comments: post.comments.map((comment) => ({
        id: comment.id,
        text: comment.commentText,
        author: comment.authorUsername,
        createdAt: comment.createdAt,
      })),
      createdAt: post.createdAt,
    }))

    return NextResponse.json(formattedPosts)
  } catch (error) {
    console.error('Error fetching posts:', error)
    return NextResponse.json(
      { error: 'Failed to fetch posts' },
      { status: 500 }
    )
  }
}
