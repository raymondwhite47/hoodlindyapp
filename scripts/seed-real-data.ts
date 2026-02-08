import { prisma } from '@/lib/db'

/**
 * Seed script to populate the database with real data from CSV files
 * This script imports users, neighborhoods, auctions, posts, comments, bids, and wallets
 * Run with: npx ts-node scripts/seed-real-data.ts
 */

async function main() {
  console.log('🌱 Starting database seed with real data...')

  try {
    // 1. Create Neighborhoods
    console.log('📍 Creating neighborhoods...')
    const downtown = await prisma.neighborhood.upsert({
      where: { name: 'Downtown' },
      update: {},
      create: {
        name: 'Downtown',
        color: '#00C8FF',
        centerLat: 45.518,
        centerLng: -122.678,
        boundsLatlng: '45.523,-122.682;45.520,-122.671;45.513,-122.676;45.515,-122.686',
      },
    })
    console.log(`✅ Created neighborhood: ${downtown.name}`)

    // 2. Create Users
    console.log('👥 Creating users...')
    const users = await Promise.all([
      prisma.user.upsert({
        where: { username: 'RaymondW' },
        update: {},
        create: {
          email: 'raymond@example.com',
          password: 'hashed_password_raymond', // In production, use bcrypt
          username: 'RaymondW',
          fullName: 'Raymond White',
          profilePhoto: 'https://img.example.com/raymond.png',
          postComments: ['Great work!', 'Love this!'],
          postPublished: ['Neighborhood BBQ'],
          postBookmarks: [],
          isFollowedBy: ['AliceH', 'JohnC'],
          postsLiked: ['Neighborhood BBQ', 'Smartwatch'],
          isFollowing: ['AliceH', 'JohnC'],
        },
      }),
      prisma.user.upsert({
        where: { username: 'AliceH' },
        update: {},
        create: {
          email: 'alice@example.com',
          password: 'hashed_password_alice',
          username: 'AliceH',
          fullName: 'Alice Harper',
          profilePhoto: 'https://img.example.com/alice.png',
          postComments: [],
          postPublished: [],
          postBookmarks: [],
          isFollowedBy: ['RaymondW'],
          postsLiked: [],
          isFollowing: ['RaymondW'],
        },
      }),
      prisma.user.upsert({
        where: { username: 'JohnC' },
        update: {},
        create: {
          email: 'john@example.com',
          password: 'hashed_password_john',
          username: 'JohnC',
          fullName: 'John Chen',
          profilePhoto: 'https://img.example.com/john.png',
          postComments: [],
          postPublished: [],
          postBookmarks: [],
          isFollowedBy: ['RaymondW'],
          postsLiked: [],
          isFollowing: ['RaymondW'],
        },
      }),
    ])
    console.log(`✅ Created ${users.length} users`)

    // 3. Create Wallets
    console.log('💰 Creating wallets...')
    const wallets = await Promise.all(
      users.map((user) =>
        prisma.wallet.upsert({
          where: { userId: user.id },
          update: {},
          create: {
            userId: user.id,
            credits: user.username === 'RaymondW' ? 250 : 500,
            lastUpdated: new Date(),
          },
        })
      )
    )
    console.log(`✅ Created ${wallets.length} wallets`)

    // 4. Create Auctions
    console.log('🏆 Creating auctions...')
    const auction = await prisma.auction.upsert({
      where: { id: 'AUC_01' },
      update: {},
      create: {
        id: 'AUC_01',
        title: 'Electric Scooter',
        itemImage: 'https://img.example.com/scooter.jpg',
        startingPrice: 50,
        currentBid: 75,
        endsAt: new Date('2026-01-25T19:00:00Z'),
        sellerUsername: 'RaymondW',
        neighborhood: 'Downtown',
      },
    })
    console.log(`✅ Created auction: ${auction.title}`)

    // 5. Create Bids
    console.log('💵 Creating bids...')
    const bid = await prisma.bid.upsert({
      where: { id: '1' },
      update: {},
      create: {
        id: '1',
        auctionId: 'AUC_01',
        bidderUsername: 'AliceH',
        bidAmount: 80,
      },
    })
    console.log(`✅ Created bid: $${bid.bidAmount} by ${bid.bidderUsername}`)

    // 6. Create Posts
    console.log('📝 Creating posts...')
    const post = await prisma.post.upsert({
      where: { id: '1' },
      update: {},
      create: {
        id: '1',
        title: 'Neighborhood BBQ',
        imageUrl: 'https://img.example.com/bbq.jpg',
        content: 'Join us for free food and music!',
        authorUsername: 'RaymondW',
        neighborhood: 'Downtown',
        likesCount: 24,
        commentsCount: 1,
      },
    })
    console.log(`✅ Created post: ${post.title}`)

    // 7. Create Comments
    console.log('💬 Creating comments...')
    const comment = await prisma.comment.upsert({
      where: { id: '1' },
      update: {},
      create: {
        id: '1',
        postId: '1',
        authorUsername: 'AliceH',
        commentText: 'Looks great Raymond!',
      },
    })
    console.log(`✅ Created comment by ${comment.authorUsername}`)

    // 8. Create Community Projects
    console.log('🌳 Creating community projects...')
    const project = await prisma.communityProject.upsert({
      where: { id: '1' },
      update: {},
      create: {
        id: '1',
        title: 'Park Cleanup',
        projectType: 'Volunteer',
        description: 'Help clean up the downtown park this weekend!',
        organizerUsername: 'RaymondW',
        neighborhood: 'Downtown',
        startDate: new Date('2026-01-28'),
        endDate: new Date('2026-01-28'),
      },
    })
    console.log(`✅ Created project: ${project.title}`)

    console.log('\n✨ Database seed completed successfully!')
    console.log(`
📊 Summary:
  • Neighborhoods: 1
  • Users: ${users.length}
  • Wallets: ${wallets.length}
  • Auctions: 1
  • Bids: 1
  • Posts: 1
  • Comments: 1
  • Community Projects: 1
    `)
  } catch (error) {
    console.error('❌ Error seeding database:', error)
    process.exit(1)
  } finally {
    await prisma.$disconnect()
  }
}

main()
