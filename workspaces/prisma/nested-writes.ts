// EXERCISE: Nested writes
// ─────────────────────────────────────────────────────────────────────────────
// Practice creating/updating related records in a single Prisma call:
//   1. Create a user with 3 posts in one operation
//   2. Update a post and add a new comment simultaneously
//   3. Use connectOrCreate for a tag (create if not exists, connect if it does)
//
// KEY CONCEPT: nested writes are automatically wrapped in a transaction
// HINT: data: { posts: { create: [...] } } — creates posts and links them
// ─────────────────────────────────────────────────────────────────────────────

import { prisma } from '../../lib/db';

async function main() {
  // TODO 1: Create a user with 3 posts in one nested write
  // const user = await prisma.user.create({
  //   data: {
  //     email: 'charlie@example.com',
  //     name: 'Charlie',
  //     posts: {
  //       create: [
  //         { title: 'Charlie Post 1', published: true },
  //         { title: 'Charlie Post 2', published: false },
  //         { title: 'Charlie Post 3', published: true },
  //       ],
  //     },
  //   },
  //   include: { posts: true },
  // })
  // console.log('User posts:', user.posts.length) // 3

  // TODO 2: Update post title AND add a new comment in one call
  // await prisma.post.update({
  //   where: { id: 1 },
  //   data: {
  //     title: 'Updated Title',
  //     comments: {
  //       create: { body: 'Great post!' },
  //     },
  //   },
  // })

  // TODO 3: connectOrCreate for a tag
  // await prisma.post.update({
  //   where: { id: 1 },
  //   data: {
  //     tags: {
  //       connectOrCreate: {
  //         where: { name: 'webdev' },
  //         create: { name: 'webdev' },
  //       },
  //     },
  //   },
  // })
}

main().catch(console.error).finally(() => prisma.$disconnect());
