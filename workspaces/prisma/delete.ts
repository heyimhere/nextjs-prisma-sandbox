// EXERCISE: Delete records
// ─────────────────────────────────────────────────────────────────────────────
// Practice deleting data with Prisma:
//   1. Delete a single post by ID
//   2. Delete all posts by a user (deleteMany)
//   3. Configure cascade delete on Post so deleting a User also deletes their posts
//
// KEY CONCEPT: FK constraints mean you may need to delete related records first
// HINT: add onDelete: Cascade to the Post @relation to enable cascade
// ─────────────────────────────────────────────────────────────────────────────

import { prisma } from '../../lib/db';

async function main() {
  // TODO 1: Delete a specific post by ID
  // const deleted = await prisma.post.delete({
  //   where: { id: 1 },
  // })
  // console.log('Deleted post:', deleted)

  // TODO 2: Delete all posts by a specific user
  // const result = await prisma.post.deleteMany({
  //   where: { authorId: 1 },
  // })
  // console.log('Deleted posts:', result.count)

  // TODO 3: Try deleting a user who has posts — it will fail without cascade
  // await prisma.user.delete({ where: { id: 1 } })
  // → throws: Foreign key constraint failed
  //
  // Fix: add onDelete: Cascade to Post's relation in schema.prisma:
  //   author User @relation(fields: [authorId], references: [id], onDelete: Cascade)
  //
  // Then run: npx prisma migrate dev --name add-post-cascade
  // Now deleting a User will also delete all their Posts

  // TODO 4: After adding cascade, delete a user WITH their posts in one call
  // await prisma.user.delete({ where: { id: 2 } })
}

main().catch(console.error).finally(() => prisma.$disconnect());
