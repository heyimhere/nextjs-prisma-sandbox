// EXERCISE: Create records
// ─────────────────────────────────────────────────────────────────────────────
// Practice inserting data with Prisma:
//   1. Create a single User with email and name
//   2. Create multiple Posts at once with createMany
//   3. Create a User with two Posts in a single nested write
//
// Run this file with: npx ts-node workspaces/prisma/create.ts
// (or paste into a Server Action / API route to test)
//
// KEY CONCEPT: create() returns the created record; createMany() returns { count }
// HINT: Wrap in try/catch — unique constraint violations throw PrismaClientKnownRequestError
// ─────────────────────────────────────────────────────────────────────────────

import { prisma } from '../../lib/db';

async function main() {
  // TODO 1: Create a single user
  // const user = await prisma.user.create({
  //   data: {
  //     email: 'alice@example.com',
  //     name: 'Alice',
  //   },
  // })
  // console.log('Created user:', user)

  // TODO 2: Create multiple posts at once
  // const result = await prisma.post.createMany({
  //   data: [
  //     { title: 'First Post', authorId: ??? },
  //     { title: 'Second Post', authorId: ??? },
  //   ],
  // })
  // console.log('Created posts:', result.count)

  // TODO 3: Create a user with nested posts in one operation
  // const userWithPosts = await prisma.user.create({
  //   data: {
  //     email: 'bob@example.com',
  //     name: 'Bob',
  //     posts: {
  //       create: [
  //         { title: 'Bob Post 1' },
  //         { title: 'Bob Post 2' },
  //       ],
  //     },
  //   },
  //   include: { posts: true },  // ← include nested posts in the return value
  // })
  // console.log('User with posts:', userWithPosts)
}

main().catch(console.error).finally(() => prisma.$disconnect());
