// EXERCISE: One-to-many relations
// ─────────────────────────────────────────────────────────────────────────────
// Practice querying relations with include and select:
//   1. Query a user and include all their posts
//   2. Query all posts and include their author
//   3. Query users and include only their PUBLISHED posts (filtered include)
//   4. Count posts per user without loading them
//
// KEY CONCEPT: include eagerly loads related records; select constrains which fields
// HINT: include and select cannot both be used at the top level
// ─────────────────────────────────────────────────────────────────────────────

import { prisma } from '../../lib/db';

async function main() {
  // TODO 1: User with their posts
  // const userWithPosts = await prisma.user.findUnique({
  //   where: { id: 1 },
  //   include: { posts: true },
  // })

  // TODO 2: Posts with their author
  // const postsWithAuthor = await prisma.post.findMany({
  //   include: { author: true },
  // })

  // TODO 3: Users with only their published posts (filtered include)
  // const usersWithPublished = await prisma.user.findMany({
  //   include: {
  //     posts: {
  //       where: { published: true },
  //       orderBy: { createdAt: 'desc' },
  //     },
  //   },
  // })

  // TODO 4: Count posts per user (no fetching post data)
  // const usersWithCount = await prisma.user.findMany({
  //   include: {
  //     _count: {
  //       select: { posts: true },
  //     },
  //   },
  // })
  // console.log(usersWithCount[0]._count.posts) // number of posts
}

main().catch(console.error).finally(() => prisma.$disconnect());
