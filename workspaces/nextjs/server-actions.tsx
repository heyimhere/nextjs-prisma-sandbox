// EXERCISE: Server Actions
// ─────────────────────────────────────────────────────────────────────────────
// Build a "Create Post" form using a Server Action:
//   1. Form with title and content fields
//   2. The form action is a Server Action (async function with 'use server')
//   3. The action reads FormData, validates, writes to DB with Prisma
//   4. Calls revalidatePath('/posts') after the mutation
//   5. The post list on /posts re-renders with the new post
//
// KEY CONCEPT: Server Actions are async functions marked 'use server' that run on the server
// HINT: Wire to form: <form action={createPost}> — no event handler needed
// ─────────────────────────────────────────────────────────────────────────────

// ─── app/posts/actions.ts ────────────────────────────────────────────────────
// 'use server'
// import { prisma } from '@/lib/db'
// import { revalidatePath } from 'next/cache'
//
// export async function createPost(formData: FormData) {
//   // TODO: extract title = formData.get('title') as string
//   // TODO: extract content = formData.get('content') as string
//   // TODO: validate that title is not empty
//   // TODO: await prisma.post.create({ data: { title, content, authorId: 1 } })
//   // TODO: revalidatePath('/posts')
// }

// ─── app/posts/page.tsx ──────────────────────────────────────────────────────
// import { createPost } from './actions'
// import { prisma } from '@/lib/db'
//
// export default async function PostsPage() {
//   const posts = await prisma.post.findMany({ orderBy: { createdAt: 'desc' } })
//   return (
//     <div>
//       <form action={createPost}>
//         {/* TODO: title input, content textarea, submit button */}
//       </form>
//       <ul>
//         {posts.map((p) => <li key={p.id}>{p.title}</li>)}
//       </ul>
//     </div>
//   )
// }

export {};
