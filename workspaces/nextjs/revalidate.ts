// EXERCISE: revalidatePath / revalidateTag
// ─────────────────────────────────────────────────────────────────────────────
// Practice cache invalidation after mutations:
//   Part 1 — revalidatePath:
//     Build a delete-post Server Action that calls revalidatePath('/posts')
//   Part 2 — revalidateTag:
//     Refactor: tag the data fetch with cacheTag('posts')
//     The delete action calls revalidateTag('posts') instead
//
// KEY CONCEPT: revalidatePath = whole URL; revalidateTag = all entries with that tag
// HINT: both must be called from Server Actions or Route Handlers only
// ─────────────────────────────────────────────────────────────────────────────

// ─── Part 1: revalidatePath ───────────────────────────────────────────────────
// 'use server'
// import { prisma } from '@/lib/db'
// import { revalidatePath } from 'next/cache'
//
// export async function deletePost(formData: FormData) {
//   const id = Number(formData.get('id'))
//   // TODO: await prisma.post.delete({ where: { id } })
//   // TODO: revalidatePath('/posts')
// }

// ─── Part 2: revalidateTag ────────────────────────────────────────────────────
// In your data fetch function, tag it:
//
// async function getPosts() {
//   'use cache'
//   cacheTag('posts')
//   return prisma.post.findMany()
// }
//
// In the delete action, use revalidateTag instead:
//
// export async function deletePostV2(formData: FormData) {
//   'use server'
//   const id = Number(formData.get('id'))
//   // TODO: delete the post
//   // TODO: revalidateTag('posts')
// }

export {};
