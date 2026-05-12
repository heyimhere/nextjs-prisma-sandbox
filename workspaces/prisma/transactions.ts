// EXERCISE: Transactions
// ─────────────────────────────────────────────────────────────────────────────
// Practice wrapping multiple operations in a transaction:
//   1. Sequential transaction: transfer post authorship from user A to user B
//   2. Interactive transaction: read, validate, then write (with conditional logic)
//   3. Verify that if one operation fails, ALL are rolled back
//
// KEY CONCEPT: $transaction ensures all-or-nothing — no partial writes
// HINT: inside the callback, use tx instead of prisma for all queries
// ─────────────────────────────────────────────────────────────────────────────

import { prisma } from '../../lib/db';

async function main() {
  // TODO 1: Sequential transaction — simple array form
  // All run in one transaction; if any throws, all roll back
  // const [updatedPosts, log] = await prisma.$transaction([
  //   prisma.post.updateMany({
  //     where: { authorId: 1 },
  //     data: { authorId: 2 },
  //   }),
  //   prisma.user.update({
  //     where: { id: 1 },
  //     data: { name: 'Former Author' },
  //   }),
  // ])

  // TODO 2: Interactive transaction — use when you need to read before writing
  // await prisma.$transaction(async (tx) => {
  //   // Read the source user
  //   const source = await tx.user.findUnique({ where: { id: 1 }, include: { posts: true } })
  //   if (!source) throw new Error('Source user not found')   // ← rolls back
  //
  //   // Read the target user
  //   const target = await tx.user.findUnique({ where: { id: 2 } })
  //   if (!target) throw new Error('Target user not found')
  //
  //   // Transfer all posts
  //   await tx.post.updateMany({
  //     where: { authorId: source.id },
  //     data: { authorId: target.id },
  //   })
  //
  //   console.log(`Transferred ${source.posts.length} posts from ${source.name} to ${target.name}`)
  // })

  // TODO 3: Test rollback — throw inside the callback and verify no changes persisted
  // try {
  //   await prisma.$transaction(async (tx) => {
  //     await tx.post.updateMany({ where: {}, data: { published: false } })
  //     throw new Error('Rollback test')  // ← this should undo the update above
  //   })
  // } catch (e) {
  //   console.log('Transaction rolled back:', (e as Error).message)
  // }
  // const posts = await prisma.post.findMany({ where: { published: true } })
  // console.log('Published posts after rollback:', posts.length)  // should be unchanged
}

main().catch(console.error).finally(() => prisma.$disconnect());
