// EXERCISE: Update records
// ─────────────────────────────────────────────────────────────────────────────
// Practice updating data with Prisma:
//   1. Update a user's name by ID
//   2. Publish all unpublished posts (updateMany)
//   3. Atomically increment a field (no read-modify-write race condition)
//
// KEY CONCEPT: update() throws if record not found; updateMany() returns { count: 0 }
// HINT: atomic ops: data: { views: { increment: 1 } }
// ─────────────────────────────────────────────────────────────────────────────

import { prisma } from '../../lib/db';

async function main() {
  // TODO 1: Update a user's name by ID
  // const updated = await prisma.user.update({
  //   where: { id: 1 },
  //   data: { name: 'Alice Updated' },
  // })
  // console.log('Updated user:', updated)

  // TODO 2: Publish all unpublished posts at once
  // const result = await prisma.post.updateMany({
  //   where: { published: false },
  //   data: { published: true },
  // })
  // console.log('Published posts:', result.count)

  // TODO 3: Upsert — update if exists, create if not
  // const user = await prisma.user.upsert({
  //   where: { email: 'newuser@example.com' },
  //   update: { name: 'Updated Name' },
  //   create: { email: 'newuser@example.com', name: 'New User' },
  // })
  // console.log('Upserted user:', user)

  // BONUS: Atomic increment (useful for view counts, likes)
  // Add a viewCount Int @default(0) field to Post schema first, then:
  // await prisma.post.update({
  //   where: { id: 1 },
  //   data: { viewCount: { increment: 1 } },
  // })
}

main().catch(console.error).finally(() => prisma.$disconnect());
