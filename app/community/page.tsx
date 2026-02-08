'use client'

import { useEffect, useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Heart, MessageCircle } from 'lucide-react'

interface Comment {
  id: string
  text: string
  author: string
  createdAt: string
}

interface Post {
  id: string
  title: string
  imageUrl: string
  content: string
  authorUsername: string
  neighborhood: string
  likesCount: number
  commentsCount: number
  comments: Comment[]
  createdAt: string
}

export default function CommunityPage() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    /**
     * Fetch community posts from the API
     * This connects to /api/posts which queries the database
     */
    const fetchPosts = async () => {
      try {
        setLoading(true)
        const response = await fetch('/api/posts')
        
        if (!response.ok) {
          throw new Error('Failed to fetch posts')
        }
        
        const data = await response.json()
        setPosts(data)
        setError(null)
      } catch (err) {
        console.error('Error fetching posts:', err)
        setError('Failed to load posts. Please try again later.')
      } finally {
        setLoading(false)
      }
    }

    fetchPosts()
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A0A0A] to-[#1a1a1a] text-white">
      {/* Header */}
      <div className="border-b border-[#00C8FF]/20 py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-4xl font-bold mb-2 text-[#00C8FF]">Community</h1>
          <p className="text-gray-400">Connect with your neighbors and share what's happening</p>
        </div>
      </div>

      {/* Create Post */}
      <div className="border-b border-[#00C8FF]/20 py-6 px-4">
        <div className="max-w-2xl mx-auto">
          <Card className="bg-[#1a1a1a] border-[#00C8FF]/20 p-4">
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-[#00C8FF]/20 flex items-center justify-center flex-shrink-0">
                <span className="text-[#00C8FF] text-sm font-semibold">U</span>
              </div>
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="What's happening in your neighborhood?"
                  className="w-full bg-[#0A0A0A] border border-[#00C8FF]/20 rounded px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-[#00C8FF]"
                />
                <div className="flex gap-2 mt-4">
                  <Button className="bg-[#00C8FF] hover:bg-[#00C8FF]/80 text-black font-semibold">
                    Post
                  </Button>
                  <Button variant="outline" className="border-[#00C8FF] text-[#00C8FF] hover:bg-[#00C8FF]/10">
                    Cancel
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Feed */}
      <div className="py-8 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Loading State */}
          {loading && (
            <div className="text-center py-12">
              <p className="text-gray-400">Loading posts...</p>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="bg-[#FF4F4F]/10 border border-[#FF4F4F] rounded-lg p-4 text-[#FF4F4F] mb-6">
              {error}
            </div>
          )}

          {/* Posts */}
          {!loading && posts.length > 0 && (
            <div className="space-y-6">
              {posts.map((post) => (
                <Card key={post.id} className="bg-[#1a1a1a] border-[#00C8FF]/20 overflow-hidden hover:border-[#00C8FF]/50 transition-colors">
                  {/* Post Header */}
                  <div className="p-4 border-b border-[#00C8FF]/20">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#00C8FF]/20 flex items-center justify-center flex-shrink-0">
                        <span className="text-[#00C8FF] text-sm font-semibold">
                          {post.authorUsername.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-white">{post.authorUsername}</p>
                        <p className="text-xs text-gray-500">{post.neighborhood}</p>
                      </div>
                    </div>
                  </div>

                  {/* Post Content */}
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-white mb-2">{post.title}</h3>
                    <p className="text-gray-300 mb-4">{post.content}</p>

                    {/* Image Placeholder */}
                    {post.imageUrl && (
                      <div className="relative h-48 bg-gradient-to-br from-[#00C8FF]/20 to-[#FFD85B]/20 rounded mb-4 flex items-center justify-center">
                        <div className="text-center">
                          <p className="text-[#00C8FF] text-sm">Post Image</p>
                          <p className="text-gray-500 text-xs mt-1">{post.imageUrl}</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Post Footer - Engagement */}
                  <div className="px-4 py-3 border-t border-[#00C8FF]/20 flex gap-6">
                    <button className="flex items-center gap-2 text-gray-400 hover:text-[#00C8FF] transition-colors">
                      <Heart size={18} />
                      <span className="text-sm">{post.likesCount}</span>
                    </button>
                    <button className="flex items-center gap-2 text-gray-400 hover:text-[#00C8FF] transition-colors">
                      <MessageCircle size={18} />
                      <span className="text-sm">{post.commentsCount}</span>
                    </button>
                  </div>

                  {/* Comments */}
                  {post.comments.length > 0 && (
                    <div className="px-4 py-3 bg-[#0A0A0A]/50 border-t border-[#00C8FF]/20">
                      <p className="text-xs text-gray-500 mb-3 font-semibold">Comments</p>
                      <div className="space-y-3">
                        {post.comments.slice(0, 2).map((comment) => (
                          <div key={comment.id} className="flex gap-2">
                            <div className="w-8 h-8 rounded-full bg-[#00C8FF]/20 flex items-center justify-center flex-shrink-0">
                              <span className="text-[#00C8FF] text-xs font-semibold">
                                {comment.author.charAt(0).toUpperCase()}
                              </span>
                            </div>
                            <div className="flex-1">
                              <p className="text-sm">
                                <span className="font-semibold text-white">{comment.author}</span>
                                {' '}
                                <span className="text-gray-300">{comment.text}</span>
                              </p>
                              <p className="text-xs text-gray-500 mt-1">
                                {new Date(comment.createdAt).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                      {post.comments.length > 2 && (
                        <button className="text-xs text-[#00C8FF] hover:underline mt-3">
                          View all {post.comments.length} comments
                        </button>
                      )}
                    </div>
                  )}
                </Card>
              ))}
            </div>
          )}

          {/* Empty State */}
          {!loading && posts.length === 0 && !error && (
            <div className="text-center py-12">
              <p className="text-gray-400 mb-4">No posts yet. Be the first to share!</p>
              <Button className="bg-[#00C8FF] hover:bg-[#00C8FF]/80 text-black font-semibold">
                Create Post
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
