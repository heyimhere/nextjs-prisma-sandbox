// EXERCISE: Filtering + pagination
// ─────────────────────────────────────────────────────────────────────────────
// Build a paginated, filterable post query:
//   1. Offset pagination: 5 posts per page, sorted by createdAt desc
//   2. Filter by published status AND title search (combined)
//   3. Cursor-based pagination using the last id as cursor
//   4. Total count for pagination UI
//
// KEY CONCEPT: offset pagination is simple; cursor pagination scales better
// HINT: cursor pagination skips the cursor item itself: skip: 1 after cursor
// ─────────────────────────────────────────────────────────────────────────────

import { prisma } from '../../lib/db';

const PAGE_SIZE = 5;

async function main() {
  // TODO 1: Offset pagination — page 1, page 2, etc.
  // const page = 1
  // const posts = await prisma.post.findMany({
  //   take: PAGE_SIZE,
  //   skip: (page - 1) * PAGE_SIZE,
  //   orderBy: { createdAt: 'desc' },
  // })

  // TODO 2: Filter + sort combined
  // const q = 'react'
  // const filtered = await prisma.post.findMany({
  //   where: {
  //     AND: [
  //       { published: true },
  //       { title: { contains: q, mode: 'insensitive' } },
  //     ],
  //   },
  //   orderBy: { createdAt: 'desc' },
  //   take: PAGE_SIZE,
  // })

  // TODO 3: Get total count for pagination UI
  // const total = await prisma.post.count({ where: { published: true } })
  // const totalPages = Math.ceil(total / PAGE_SIZE)

  // TODO 4: Cursor-based pagination (efficient on large datasets)
  // First page — no cursor
  // const firstPage = await prisma.post.findMany({
  //   take: PAGE_SIZE,
  //   orderBy: { id: 'asc' },
  // })
  //
  // Next page — cursor is the last item's id
  // const lastId = firstPage[firstPage.length - 1].id
  // const nextPage = await prisma.post.findMany({
  //   take: PAGE_SIZE,
  //   skip: 1,         // skip the cursor item itself
  //   cursor: { id: lastId },
  //   orderBy: { id: 'asc' },
  // })
}

main().catch(console.error).finally(() => prisma.$disconnect());
