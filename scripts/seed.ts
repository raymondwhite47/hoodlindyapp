import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// CSV data from attachments
const neighborhoodsData = [
  {
    id: 'neighborhood_1',
    name: 'Downtown',
    color: '#00C8FF',
    centerLat: 45.518,
    centerLng: -122.678,
  },
]

const usersData = [
  {
    id: 'user_1',
    email: 'raymond@example.com',
    password: 'hashed_password_1', // In production, use bcrypt
    username: 'RaymondW',
    fullName: 'Raymond White',
    profilePhoto: 'https://img.example.com/raymond.png',
  },
  {
    id: 'user_2',
    email: 'alice@example.com',
    password: 'hashed_password_2',
    username: 'AliceH',
    fullName: 'Alice Harper',
    profilePhoto: 'https://img.example.com/alice.png',
  },
  {
    id: 'user_3',
    email: 'john@example.com',
    password: 'hashed_password_3',
    username: 'JohnC',
    fullName: 'John Chen',
    profilePhoto: 'https://img.example.com/john.png',
  },
]

const auctionsData = [
  {
    id: 'AUC_01',
    title: 'Electric Scooter',
    itemImage: 'https://img.example.com/scooter.jpg',
    startingPrice: 50,
    currentBid: 75,
    endsAt: new Date('2026-01-25T19:00:00Z'),
    seller_username: 'RaymondW',
    neighborhood_id: 'neighborhood_1',
    createdAt: new Date('2026-01-23T09:00:00Z'),
    updatedAt: new Date('2026-01-23T09:30:00Z'),
  },
]

const bidsData = [
  {
    id: 'bid_1',
    auction_id: 'AUC_01',
    bidder_username: 'AliceH',
    bid_amount: 80,
    createdAt: new Date('2026-01-23T19:10:00Z'),
    updatedAt: new Date('2026-01-23T19:15:00Z'),
  },
]

const postsData = [
  {
    id: 'post_1',
    content: 'Join us for free food and music!',
    author_username: 'RaymondW',
    neighborhood_id: 'neighborhood_1',
    createdAt: new Date('2026-01-22T10:00:00Z'),
    updatedAt: new Date('2026-01-22T10:30:00Z'),
  },
]

const commentsData = [
  {
    id: 'comment_1',
    post_id: 'post_1',
    author_username: 'AliceH',
    comment_text: 'Looks great Raymond!',
    createdAt: new Date('2026-01-22T11:00:00Z'),
    updatedAt: new Date('2026-01-22T11:05:00Z'),
  },
]

const communityProjectsData = [
  {
    id: 'project_1',
    title: 'Park Cleanup',
    description: 'Help clean up the downtown park this weekend!',
    category: 'volunteer',
    neighborhood_id: 'neighborhood_1',
  },
]

async function seed() {
  console.log('🌱 Starting database seed...\n')

  try {
    // 1. Seed Neighborhoods
    console.log('📍 Seeding neighborhoods...')
    for (const neighborhood of neighborhoodsData) {
      await prisma.neighborhood.upsert({
        where: { id: neighborhood.id },
        update: {},
        create: neighborhood,
      })
    }
    console.log(`✅ Seeded ${neighborhoodsData.length} neighborhood(s)\n`)

    // 2. Seed Users
    console.log('👥 Seeding users...')
    for (const user of usersData) {
      await prisma.user.upsert({
        where: { id: user.id },
        update: {},
        create: user,
      })
    }
    console.log(`✅ Seeded ${usersData.length} user(s)\n`)

    // 3. Seed Auctions (with seller ID lookup)
    console.log('🏆 Seeding auctions...')
    for (const auction of auctionsData) {
      const seller = usersData.find((u) => u.username === auction.seller_username)
      if (!seller) {
        console.warn(`⚠️  Seller not found for auction ${auction.id}`)
        continue
      }

      await prisma.auction.upsert({
        where: { id: auction.id },
        update: {},
        create: {
          id: auction.id,
          title: auction.title,
          itemImage: auction.itemImage,
          startingPrice: auction.startingPrice,
          currentBid: auction.currentBid,
          endsAt: auction.endsAt,
          sellerId: seller.id,
          neighborhoodId: auction.neighborhood_id,
          createdAt: auction.createdAt,
          updatedAt: auction.updatedAt,
        },
      })
    }
    console.log(`✅ Seeded ${auctionsData.length} auction(s)\n`)

    // 4. Seed Bids (with bidder ID lookup)
    console.log('💰 Seeding bids...')
    for (const bid of bidsData) {
      const bidder = usersData.find((u) => u.username === bid.bidder_username)
      if (!bidder) {
        console.warn(`⚠️  Bidder not found for bid ${bid.id}`)
        continue
      }

      await prisma.bid.upsert({
        where: { id: bid.id },
        update: {},
        create: {
          id: bid.id,
          auctionId: bid.auction_id,
          bidderId: bidder.id,
          bidAmount: bid.bid_amount,
          createdAt: bid.createdAt,
          updatedAt: bid.updatedAt,
        },
      })
    }
    console.log(`✅ Seeded ${bidsData.length} bid(s)\n`)

    // 5. Seed Posts (with author ID lookup)
    console.log('📝 Seeding posts...')
    for (const post of postsData) {
      const author = usersData.find((u) => u.username === post.author_username)
      if (!author) {
        console.warn(`⚠️  Author not found for post ${post.id}`)
        continue
      }

      await prisma.post.upsert({
        where: { id: post.id },
        update: {},
        create: {
          id: post.id,
          content: post.content,
          authorId: author.id,
          neighborhoodId: post.neighborhood_id,
          createdAt: post.createdAt,
          updatedAt: post.updatedAt,
        },
      })
    }
    console.log(`✅ Seeded ${postsData.length} post(s)\n`)

    // 6. Seed Comments (with author ID lookup)
    console.log('💬 Seeding comments...')
    for (const comment of commentsData) {
      const author = usersData.find((u) => u.username === comment.author_username)
      if (!author) {
        console.warn(`⚠️  Author not found for comment ${comment.id}`)
        continue
      }

      await prisma.comment.upsert({
        where: { id: comment.id },
        update: {},
        create: {
          id: comment.id,
          content: comment.comment_text,
          authorId: author.id,
          postId: comment.post_id,
          createdAt: comment.createdAt,
          updatedAt: comment.updatedAt,
        },
      })
    }
    console.log(`✅ Seeded ${commentsData.length} comment(s)\n`)

    // 7. Seed Community Projects
    console.log('🤝 Seeding community projects...')
    for (const project of communityProjectsData) {
      await prisma.communityProject.upsert({
        where: { id: project.id },
        update: {},
        create: {
          id: project.id,
          title: project.title,
          description: project.description,
          category: project.category,
          neighborhoodId: project.neighborhood_id,
        },
      })
    }
    console.log(`✅ Seeded ${communityProjectsData.length} community project(s)\n`)

    console.log('🎉 Database seeding completed successfully!')
  } catch (error) {
    console.error('❌ Error during seeding:', error)
    process.exit(1)
  } finally {
    await prisma.$disconnect()
  }
}

seed()
