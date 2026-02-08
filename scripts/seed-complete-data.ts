import { prisma } from '@/lib/db'

/**
 * Complete seed script with all neighborhoods and expanded data
 * Imports all 5 neighborhoods from CSV data
 * Run with: npx ts-node scripts/seed-complete-data.ts
 */

async function main() {
  console.log('🌱 Starting complete database seed with all neighborhoods...')

  try {
    // 1. Create All Neighborhoods (5 total)
    console.log('📍 Creating neighborhoods...')
    const neighborhoods = await Promise.all([
      prisma.neighborhood.upsert({
        where: { name: 'Downtown' },
        update: {},
        create: {
          name: 'Downtown',
          color: '#00C8FF',
          centerLat: 45.518,
          centerLng: -122.678,
          boundsLatlng: '45.523,-122.682;45.520,-122.671;45.513,-122.676;45.515,-122.686',
        },
      }),
      prisma.neighborhood.upsert({
        where: { name: 'Pearl District' },
        update: {},
        create: {
          name: 'Pearl District',
          color: '#FFD85B',
          centerLat: 45.530,
          centerLng: -122.682,
          boundsLatlng: '45.534,-122.689;45.527,-122.675;45.523,-122.682;45.528,-122.690',
        },
      }),
      prisma.neighborhood.upsert({
        where: { name: 'Nob Hill' },
        update: {},
        create: {
          name: 'Nob Hill',
          color: '#FF5CA8',
          centerLat: 45.532,
          centerLng: -122.698,
          boundsLatlng: '45.535,-122.704;45.529,-122.693;45.526,-122.701;45.530,-122.707',
        },
      }),
      prisma.neighborhood.upsert({
        where: { name: 'Lloyd District' },
        update: {},
        create: {
          name: 'Lloyd District',
          color: '#4FFF9F',
          centerLat: 45.531,
          centerLng: -122.655,
          boundsLatlng: '45.535,-122.661;45.529,-122.648;45.525,-122.653;45.530,-122.662',
        },
      }),
      prisma.neighborhood.upsert({
        where: { name: 'Sellwood' },
        update: {},
        create: {
          name: 'Sellwood',
          color: '#FF4F4F',
          centerLat: 45.460,
          centerLng: -122.650,
          boundsLatlng: '45.465,-122.656;45.457,-122.644;45.452,-122.650;45.458,-122.660',
        },
      }),
    ])
    console.log(`✅ Created ${neighborhoods.length} neighborhoods`)

    // 2. Create Users (expanded)
    console.log('👥 Creating users...')
    const users = await Promise.all([
      prisma.user.upsert({
        where: { username: 'RaymondW' },
        update: {},
        create: {
          email: 'raymond@example.com',
          password: 'hashed_password_raymond',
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

    // 4. Create Auctions (expanded with multiple neighborhoods)
    console.log('🏆 Creating auctions...')
    const auctions = await Promise.all([
      prisma.auction.upsert({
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
      }),
      prisma.auction.upsert({
        where: { id: 'AUC_02' },
        update: {},
        create: {
          id: 'AUC_02',
          title: 'Vintage Bicycle',
          itemImage: 'https://img.example.com/bike.jpg',
          startingPrice: 30,
          currentBid: 55,
          endsAt: new Date('2026-02-01T18:00:00Z'),
          sellerUsername: 'AliceH',
          neighborhood: 'Pearl District',
        },
      }),
      prisma.auction.upsert({
        where: { id: 'AUC_03' },
        update: {},
        create: {
          id: 'AUC_03',
          title: 'Skateboard Deck',
          itemImage: 'https://img.example.com/skateboard.jpg',
          startingPrice: 25,
          currentBid: 40,
          endsAt: new Date('2026-01-28T20:00:00Z'),
          sellerUsername: 'JohnC',
          neighborhood: 'Nob Hill',
        },
      }),
    ])
    console.log(`✅ Created ${auctions.length} auctions`)

    // 5. Create Bids
    console.log('💵 Creating bids...')
    const bids = await Promise.all([
      prisma.bid.upsert({
        where: { id: '1' },
        update: {},
        create: {
          id: '1',
          auctionId: 'AUC_01',
          bidderUsername: 'AliceH',
          bidAmount: 80,
        },
      }),
      prisma.bid.upsert({
        where: { id: '2' },
        update: {},
        create: {
          id: '2',
          auctionId: 'AUC_02',
          bidderUsername: 'RaymondW',
          bidAmount: 55,
        },
      }),
      prisma.bid.upsert({
        where: { id: '3' },
        update: {},
        create: {
          id: '3',
          auctionId: 'AUC_03',
          bidderUsername: 'AliceH',
          bidAmount: 40,
        },
      }),
    ])
    console.log(`✅ Created ${bids.length} bids`)

    // 6. Create Posts (expanded)
    console.log('📝 Creating posts...')
    const posts = await Promise.all([
      prisma.post.upsert({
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
      }),
      prisma.post.upsert({
        where: { id: '2' },
        update: {},
        create: {
          id: '2',
          title: 'Community Garden Update',
          imageUrl: 'https://img.example.com/garden.jpg',
          content: 'Our community garden is thriving! Come help us plant new vegetables.',
          authorUsername: 'AliceH',
          neighborhood: 'Pearl District',
          likesCount: 18,
          commentsCount: 3,
        },
      }),
      prisma.post.upsert({
        where: { id: '3' },
        update: {},
        create: {
          id: '3',
          title: 'Local Art Exhibition',
          imageUrl: 'https://img.example.com/art.jpg',
          content: 'Check out the amazing local artists showcasing their work this weekend!',
          authorUsername: 'JohnC',
          neighborhood: 'Nob Hill',
          likesCount: 32,
          commentsCount: 5,
        },
      }),
    ])
    console.log(`✅ Created ${posts.length} posts`)

    // 7. Create Comments
    console.log('💬 Creating comments...')
    const comments = await Promise.all([
      prisma.comment.upsert({
        where: { id: '1' },
        update: {},
        create: {
          id: '1',
          postId: '1',
          authorUsername: 'AliceH',
          commentText: 'Looks great Raymond!',
        },
      }),
      prisma.comment.upsert({
        where: { id: '2' },
        update: {},
        create: {
          id: '2',
          postId: '2',
          authorUsername: 'RaymondW',
          commentText: 'This looks amazing! When can I visit?',
        },
      }),
      prisma.comment.upsert({
        where: { id: '3' },
        update: {},
        create: {
          id: '3',
          postId: '3',
          authorUsername: 'AliceH',
          commentText: 'I love supporting local artists!',
        },
      }),
    ])
    console.log(`✅ Created ${comments.length} comments`)

    // 8. Create Community Projects
    console.log('🌳 Creating community projects...')
    const projects = await Promise.all([
      prisma.communityProject.upsert({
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
      }),
      prisma.communityProject.upsert({
        where: { id: '2' },
        update: {},
        create: {
          id: '2',
          title: 'Community Potluck',
          projectType: 'Event',
          description: 'Bring your favorite dish and meet your neighbors!',
          organizerUsername: 'AliceH',
          neighborhood: 'Pearl District',
          startDate: new Date('2026-02-05'),
          endDate: new Date('2026-02-05'),
        },
      }),
      prisma.communityProject.upsert({
        where: { id: '3' },
        update: {},
        create: {
          id: '3',
          title: 'Street Art Initiative',
          projectType: 'Initiative',
          description: 'Transform our neighborhood with beautiful murals and street art!',
          organizerUsername: 'JohnC',
          neighborhood: 'Nob Hill',
          startDate: new Date('2026-02-01'),
          endDate: new Date('2026-02-28'),
        },
      }),
    ])
    console.log(`✅ Created ${projects.length} community projects`)

    console.log('\n✨ Complete database seed finished successfully!')
    console.log(`
📊 Summary:
  • Neighborhoods: ${neighborhoods.length}
  • Users: ${users.length}
  • Wallets: ${wallets.length}
  • Auctions: ${auctions.length}
  • Bids: ${bids.length}
  • Posts: ${posts.length}
  • Comments: ${comments.length}
  • Community Projects: ${projects.length}
  
🎨 Neighborhoods with Colors:
  • Downtown (#00C8FF - Neon Blue)
  • Pearl District (#FFD85B - Neon Gold)
  • Nob Hill (#FF5CA8 - Hot Pink)
  • Lloyd District (#4FFF9F - Success Green)
  • Sellwood (#FF4F4F - Alert Red)
    `)
  } catch (error) {
    console.error('❌ Error seeding database:', error)
    process.exit(1)
  } finally {
    await prisma.$disconnect()
  }
}

main()
