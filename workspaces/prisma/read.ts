// EXERCISE: Read records
// ─────────────────────────────────────────────────────────────────────────────
// Practice querying data with Prisma:
//   1. Get all users (findMany)
//   2. Find a user by email (findUnique)
//   3. Find all published posts (where)
//   4. Search posts by title (contains filter)
//   5. Get only id and title of all posts (select)
//
// KEY CONCEPT: findUnique requires a unique field in where; findMany is flexible
// HINT: findFirst returns one or null; findMany returns array (possibly empty)
// ─────────────────────────────────────────────────────────────────────────────

import { prisma } from '../../lib/db';

async function main() {
  // TODO 1: Get all users
  // const users = await prisma.user.findMany()
  // console.log('All users:', users)

  // TODO 2: Find a specific user by email
  // const user = await prisma.user.findUnique({
  //   where: { email: 'alice@example.com' },
  // })
  // console.log('Found user:', user)

  // TODO 3: Find all published posts
  // const published = await prisma.post.findMany({
  //   where: { published: true },
  // })
  // console.log('Published posts:', published)

  // TODO 4: Search posts by title (case-insensitive contains)
  // const search = 'react'
  // const found = await prisma.post.findMany({
  //   where: {
  //     title: { contains: search, mode: 'insensitive' },
  //   },
  // })

  // TODO 5: Get only id and title (select — only those fields are fetched)
  // const previews = await prisma.post.findMany({
  //   select: { id: true, title: true },
  // })
  // console.log('Previews:', previews)
  // Note: previews[0].content would be a TypeScript error — it was not selected
}

main().catch(console.error).finally(() => prisma.$disconnect());
