// EXERCISE: Many-to-many relations
// ─────────────────────────────────────────────────────────────────────────────
// Practice Post ↔ Tag (implicit many-to-many):
//   1. Create some tags
//   2. Assign tags to a post using connect
//   3. Query posts that have a specific tag
//   4. Remove a tag from a post using disconnect
//   5. Replace all tags on a post using set
//
// KEY CONCEPT: connect links existing records; set replaces all connections
// HINT: filter by relation: where: { tags: { some: { name: 'typescript' } } }
// ─────────────────────────────────────────────────────────────────────────────

import { prisma } from '../../lib/db';

async function main() {
  // TODO 1: Create tags
  // await prisma.tag.createMany({
  //   data: [{ name: 'typescript' }, { name: 'react' }, { name: 'nextjs' }],
  //   skipDuplicates: true,
  // })

  // TODO 2: Assign existing tags to a post
  // await prisma.post.update({
  //   where: { id: 1 },
  //   data: {
  //     tags: {
  //       connect: [{ name: 'typescript' }, { name: 'react' }],
  //     },
  //   },
  // })

  // TODO 3: Query posts that have the 'typescript' tag
  // const posts = await prisma.post.findMany({
  //   where: {
  //     tags: { some: { name: 'typescript' } },
  //   },
  //   include: { tags: true },
  // })

  // TODO 4: Remove one tag from a post
  // await prisma.post.update({
  //   where: { id: 1 },
  //   data: {
  //     tags: { disconnect: { name: 'react' } },
  //   },
  // })

  // TODO 5: Replace ALL tags on a post (set disconnects others)
  // await prisma.post.update({
  //   where: { id: 1 },
  //   data: {
  //     tags: { set: [{ name: 'nextjs' }] },
  //   },
  // })
}

main().catch(console.error).finally(() => prisma.$disconnect());
